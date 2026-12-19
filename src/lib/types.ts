export type UserRole = "customer" | "agent" | "admin";

export type LoanCategorySlug = "personal" | "business" | "home" | "mortgage" | "car";

export type ApplicationStatus =
  | "submitted"
  | "kyc_verified"
  | "under_review"
  | "sanctioned"
  | "disbursed"
  | "rejected";

export type ApplicationSource = "online" | "agent_entry";

export type EmploymentType = "salaried" | "self_employed" | "business_owner";

export type DocumentType =
  | "pan_card"
  | "aadhaar_front"
  | "aadhaar_back"
  | "salary_receipt"
  | "bank_statement";

export type SocialPlatform = "instagram" | "facebook";

export interface LoanProductConfig {
  slug: LoanCategorySlug;
  name: string;
  shortTag: string;
  tagline: string;
  minRate: number;
  maxRate: number;
  defaultRate: number;
  minAmount: number;
  maxAmount: number;
  minTenureMonths: number;
  maxTenureMonths: number;
  defaultTenureMonths: number;
  maxFoir: number; // e.g., 0.55 means 55% of net monthly income
  processingFeeText: string;
  turnaroundText: string;
  highlights: string[];
  requiredDocs: string[];
}

export interface SalaryExtractionMeta {
  employerName: string;
  payMonth: string;
  grossSalary: number;
  netSalary: number;
  deductions: number;
  fetchedFromVault?: boolean;
}

export interface CustomerDocument {
  id: string;
  customerPhone: string;
  customerPanMasked: string;
  applicationId?: string;
  docType: DocumentType;
  fileName: string;
  mimeType: string;
  fileSizeBytes: number;
  uploadedAt: string;
  uploadedByRole: UserRole;
  verified: boolean;
  dataUrl?: string; // Stored for small user-uploaded files in frontend mode
  salaryMeta?: SalaryExtractionMeta;
}

export interface LoanApplication {
  id: string;
  applicationNo: string;
  source: ApplicationSource;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  age: number;
  city: string;
  employmentType: EmploymentType;
  monthlyIncome: number;
  existingEmi: number;
  panNumber: string;
  panMasked: string;
  aadhaarMasked: string;
  kycVerifiedScore: number; // 0 - 100
  loanCategory: LoanCategorySlug;
  requestedAmount: number;
  eligibleAmount: number;
  interestRate: number;
  tenureMonths: number;
  estimatedEmi: number;
  status: ApplicationStatus;
  assignedAgentName: string;
  agentNotes: string;
  documentIds: string[];
  createdAt: string;
  updatedAt: string;
}

export interface SocialPost {
  id: string;
  platform: SocialPlatform;
  externalId: string;
  title: string;
  caption: string;
  tag: string;
  mediaStyle: "gradient-emerald" | "gradient-navy" | "gradient-cobalt" | "custom";
  imageUrl?: string;
  permalink: string;
  likes: number;
  publishedAt: string;
  isVisible: boolean;
  syncedVia: "meta_webhook" | "scheduled_sync" | "manual_admin";
}

export interface JoinRequest {
  id: string;
  fullName: string;
  mobile: string;
  email: string;
  city: string;
  qualification: string;
  experienceYears: number;
  lastOrganization: string;
  joiningDate: string;
  status: "pending" | "approved" | "rejected";
  submittedAt: string;
}

export type CallbackStatus = "new" | "contacted" | "converted";

export interface CallbackRequest {
  id: string;
  fullName: string;
  mobile: string;
  loanCategory: LoanCategorySlug;
  preferredLanguage: string;
  status: CallbackStatus;
  submittedAt: string;
}

export interface AuditLogEntry {
  id: string;
  actorName: string;
  actorRole: UserRole;
  action: "DOWNLOAD_DOC" | "DOWNLOAD_DOSSIER" | "EXPORT_CSV" | "STATUS_UPDATE" | "RATE_UPDATE" | "SOCIAL_SYNC" | "AGENT_ENTRY";
  targetRef: string;
  details: string;
  timestamp: string;
}

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
}

export interface EligibilityInput {
  loanCategory: LoanCategorySlug;
  employmentType: EmploymentType;
  monthlyIncome: number;
  existingEmi: number;
  requestedAmount: number;
  tenureMonths: number;
  panValid: boolean;
  aadhaarValid: boolean;
  salarySlipAttached: boolean;
}

export interface AmortizationYear {
  year: number;
  principalPaid: number;
  interestPaid: number;
  remainingBalance: number;
}

export interface EligibilityResult {
  smartInterestRate: number;
  estimatedEmi: number;
  totalInterest: number;
  totalPayable: number;
  maxEligibleAmount: number;
  maxAllowedEmi: number;
  foirUsedPercent: number;
  kycReadinessScore: number;
  approvalBand: "Strong Match" | "Eligible" | "Conditional";
  amortization: AmortizationYear[];
}
