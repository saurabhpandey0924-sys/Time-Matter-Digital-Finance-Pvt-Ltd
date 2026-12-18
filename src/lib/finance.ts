import type {
  AmortizationYear,
  EligibilityInput,
  EligibilityResult,
  LoanProductConfig,
} from "./types";

const VERHOEFF_D = [
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  [1, 2, 3, 4, 0, 6, 7, 8, 9, 5],
  [2, 3, 4, 0, 1, 7, 8, 9, 5, 6],
  [3, 4, 0, 1, 2, 8, 9, 5, 6, 7],
  [4, 0, 1, 2, 3, 9, 5, 6, 7, 8],
  [5, 9, 8, 7, 6, 0, 4, 3, 2, 1],
  [6, 5, 9, 8, 7, 1, 0, 4, 3, 2],
  [7, 6, 5, 9, 8, 2, 1, 0, 4, 3],
  [8, 7, 6, 5, 9, 3, 2, 1, 0, 4],
  [9, 8, 7, 6, 5, 4, 3, 2, 1, 0],
];

const VERHOEFF_P = [
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  [1, 5, 7, 6, 2, 8, 3, 0, 9, 4],
  [5, 8, 0, 3, 7, 9, 6, 1, 4, 2],
  [8, 9, 1, 6, 0, 4, 3, 5, 2, 7],
  [9, 4, 5, 3, 1, 2, 6, 8, 7, 0],
  [4, 2, 8, 6, 5, 7, 3, 9, 0, 1],
  [2, 7, 9, 3, 8, 0, 6, 4, 1, 5],
  [7, 0, 4, 6, 9, 1, 3, 2, 5, 8],
];

const PAN_HOLDER_MAP: Record<string, string> = {
  P: "Individual",
  C: "Company",
  H: "HUF",
  F: "Partnership Firm",
  A: "AOP",
  T: "Trust",
};

/** Validates Indian PAN format and decodes the 4th holder-type character. */
export function validatePan(raw: string): {
  valid: boolean;
  formatted: string;
  holderType?: string;
  error?: string;
} {
  const formatted = raw.trim().toUpperCase();
  if (!formatted) {
    return { valid: false, formatted, error: "PAN number is required" };
  }
  const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
  if (!panRegex.test(formatted)) {
    return {
      valid: false,
      formatted,
      error: "Format must be 5 letters + 4 digits + 1 letter (e.g. ABCDE1234F)",
    };
  }
  const holderCode = formatted.charAt(3);
  return {
    valid: true,
    formatted,
    holderType: PAN_HOLDER_MAP[holderCode] ?? "Entity",
  };
}

/** Validates 12-digit Aadhaar using the official UIDAI Verhoeff checksum algorithm. */
export function validateAadhaar(raw: string): {
  valid: boolean;
  digits: string;
  masked: string;
  error?: string;
} {
  const digits = raw.replace(/[\s-]/g, "");
  if (!digits) {
    return { valid: false, digits, masked: "", error: "Aadhaar number is required" };
  }
  if (!/^[2-9][0-9]{11}$/.test(digits)) {
    return {
      valid: false,
      digits,
      masked: maskAadhaar(digits),
      error: "Must be 12 digits and cannot start with 0 or 1",
    };
  }

  let c = 0;
  const reversed = digits.split("").reverse();
  for (let i = 0; i < reversed.length; i++) {
    const digit = Number(reversed[i]);
    const pRow = VERHOEFF_P[i % 8];
    const dRow = VERHOEFF_D[c];
    if (!pRow || !dRow) continue;
    const pVal = pRow[digit] ?? 0;
    c = dRow[pVal] ?? 0;
  }

  if (c !== 0) {
    return {
      valid: false,
      digits,
      masked: maskAadhaar(digits),
      error: "Invalid Aadhaar checksum — please verify digits",
    };
  }

  return {
    valid: true,
    digits,
    masked: maskAadhaar(digits),
  };
}

export function maskAadhaar(raw: string): string {
  const digits = raw.replace(/[\s-]/g, "");
  if (digits.length < 4) return "XXXX-XXXX-XXXX";
  return `XXXX-XXXX-${digits.slice(-4)}`;
}

export function maskPan(raw: string): string {
  const pan = raw.trim().toUpperCase();
  if (pan.length !== 10) return "XXXXXX0000X";
  return `${pan.slice(0, 2)}XXXX${pan.slice(6)}`;
}

export function formatINR(amount: number): string {
  if (!Number.isFinite(amount)) return "₹0";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

/** Standard reducing-balance EMI plus yearly amortization summary for charting. */
export function calculateEmi(
  principal: number,
  annualRatePercent: number,
  tenureMonths: number
): {
  emi: number;
  totalInterest: number;
  totalPayable: number;
  amortization: AmortizationYear[];
} {
  if (principal <= 0 || tenureMonths <= 0) {
    return { emi: 0, totalInterest: 0, totalPayable: 0, amortization: [] };
  }

  const monthlyRate = annualRatePercent / 12 / 100;
  let emi = 0;

  if (monthlyRate === 0) {
    emi = principal / tenureMonths;
  } else {
    const factor = Math.pow(1 + monthlyRate, tenureMonths);
    emi = (principal * monthlyRate * factor) / (factor - 1);
  }

  const totalPayable = emi * tenureMonths;
  const totalInterest = Math.max(0, totalPayable - principal);

  const amortization: AmortizationYear[] = [];
  let balance = principal;
  let yearPrincipal = 0;
  let yearInterest = 0;

  for (let m = 1; m <= tenureMonths; m++) {
    const interestForMonth = balance * monthlyRate;
    const principalForMonth = Math.min(balance, emi - interestForMonth);
    balance = Math.max(0, balance - principalForMonth);
    yearPrincipal += principalForMonth;
    yearInterest += interestForMonth;

    if (m % 12 === 0 || m === tenureMonths) {
      amortization.push({
        year: Math.ceil(m / 12),
        principalPaid: Math.round(yearPrincipal),
        interestPaid: Math.round(yearInterest),
        remainingBalance: Math.round(balance),
      });
      yearPrincipal = 0;
      yearInterest = 0;
    }
  }

  return {
    emi: Math.round(emi),
    totalInterest: Math.round(totalInterest),
    totalPayable: Math.round(totalPayable),
    amortization,
  };
}

/** Computes personalized Smart Interest Rate and maximum KYC/FOIR loan eligibility. */
export function calculateSmartEligibility(
  input: EligibilityInput,
  product: LoanProductConfig
): EligibilityResult {
  const safeIncome = Math.max(0, input.monthlyIncome);
  const safeExistingEmi = Math.max(0, input.existingEmi);
  const safeTenure = Math.max(product.minTenureMonths, Math.min(product.maxTenureMonths, input.tenureMonths));

  // KYC readiness score (PAN 40 + Aadhaar 40 + Salary Slip 20)
  const kycReadinessScore =
    (input.panValid ? 40 : 0) +
    (input.aadhaarValid ? 40 : 0) +
    (input.salarySlipAttached ? 20 : 0);

  // Smart interest rate starts at default, improves for higher income & verified KYC
  let rate = product.defaultRate;
  if (safeIncome >= 150000) rate -= 0.75;
  else if (safeIncome >= 75000) rate -= 0.35;
  else if (safeIncome < 30000) rate += 0.65;

  if (input.employmentType === "salaried") rate -= 0.25;
  if (input.panValid && input.aadhaarValid) rate -= 0.2;
  if (input.salarySlipAttached) rate -= 0.15;

  const smartInterestRate = Number(
    Math.max(product.minRate, Math.min(product.maxRate, rate)).toFixed(2)
  );

  // Maximum allowable EMI based on FOIR
  const grossDisposableCap = safeIncome * product.maxFoir;
  const maxAllowedEmi = Math.max(0, Math.round(grossDisposableCap - safeExistingEmi));

  // Back-calculate max eligible principal from maxAllowedEmi
  const monthlyRate = smartInterestRate / 12 / 100;
  let maxPrincipalRaw = 0;
  if (maxAllowedEmi > 0) {
    if (monthlyRate === 0) {
      maxPrincipalRaw = maxAllowedEmi * safeTenure;
    } else {
      const factor = Math.pow(1 + monthlyRate, safeTenure);
      maxPrincipalRaw = (maxAllowedEmi * (factor - 1)) / (monthlyRate * factor);
    }
  }

  // Apply KYC confidence multiplier so unverified profiles see indicative capped guidance
  const kycFactor =
    kycReadinessScore >= 80 ? 1.0 : kycReadinessScore >= 40 ? 0.85 : 0.7;

  const maxEligibleAmount = Math.min(
    product.maxAmount,
    Math.max(0, Math.round((maxPrincipalRaw * kycFactor) / 5000) * 5000)
  );

  const requestedForCalc = Math.max(product.minAmount, Math.min(product.maxAmount, input.requestedAmount));
  const { emi, totalInterest, totalPayable, amortization } = calculateEmi(
    requestedForCalc,
    smartInterestRate,
    safeTenure
  );

  const totalObligation = safeExistingEmi + emi;
  const foirUsedPercent =
    safeIncome > 0 ? Math.min(100, Math.round((totalObligation / safeIncome) * 100)) : 100;

  let approvalBand: EligibilityResult["approvalBand"] = "Conditional";
  if (requestedForCalc <= maxEligibleAmount && kycReadinessScore >= 80) {
    approvalBand = "Strong Match";
  } else if (requestedForCalc <= maxEligibleAmount * 1.1 && maxAllowedEmi > 0) {
    approvalBand = "Eligible";
  }

  return {
    smartInterestRate,
    estimatedEmi: emi,
    totalInterest,
    totalPayable,
    maxEligibleAmount,
    maxAllowedEmi,
    foirUsedPercent,
    kycReadinessScore,
    approvalBand,
    amortization,
  };
}
