"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  EXTENDED_TRANSLATIONS,
  type ExtendedTranslation,
} from "./i18n-extended";
import type { LoanCategorySlug } from "./types";

export type SupportedLang = "en" | "hi" | "mr" | "gu" | "ta" | "te";

export interface LanguageMeta {
  code: SupportedLang;
  nativeLabel: string;
  englishLabel: string;
}

export const SUPPORTED_LANGUAGES: LanguageMeta[] = [
  { code: "en", nativeLabel: "English", englishLabel: "English" },
  { code: "hi", nativeLabel: "हिन्दी", englishLabel: "Hindi" },
  { code: "mr", nativeLabel: "मराठी", englishLabel: "Marathi" },
  { code: "gu", nativeLabel: "ગુજરાતી", englishLabel: "Gujarati" },
  { code: "ta", nativeLabel: "தமிழ்", englishLabel: "Tamil" },
  { code: "te", nativeLabel: "తెలుగు", englishLabel: "Telugu" },
];

export interface TranslationDictionary {
  nav: {
    home: string;
    loans: string;
    calculator: string;
    about: string;
    social: string;
    contact: string;
    portalLogin: string;
    applyOnline: string;
    customerPortal: string;
    agentDashboard: string;
    adminConsole: string;
    signOut: string;
    language: string;
  };
  hero: {
    trustPill: string;
    headlineStart: string;
    headlineAccent: string;
    subtitle: string;
    exploreLabel: string;
    applyFor: string;
    checkEligibility: string;
    agentDesk: string;
    interestRate: string;
    loanRange: string;
    maxFoir: string;
    turnaround: string;
    startDigitalApp: string;
  };
  trustBar: {
    kycTitle: string;
    kycSub: string;
    speedTitle: string;
    speedSub: string;
    agentTitle: string;
    agentSub: string;
    salaryTitle: string;
    salarySub: string;
  };
  loansSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    compareCta: string;
    ticketSize: string;
    maxTenure: string;
    months: string;
    applyNow: string;
    details: string;
    close: string;
    cancel: string;
    requiredDocs: string;
    rateBand: string;
    processingFee: string;
  };
  loanNames: Record<LoanCategorySlug, string>;
  calcSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cardTitle: string;
    cardSub: string;
    step1: string;
    monthlyIncome: string;
    existingEmi: string;
    loanAmountNeeded: string;
    tenureMonths: string;
    step2: string;
    panLabel: string;
    aadhaarLabel: string;
    salaryReadyLabel: string;
    smartEmiLabel: string;
    maxApplicableLabel: string;
    principal: string;
    totalInterest: string;
    totalPayable: string;
    foirLoad: string;
    applyWithDetails: string;
    useInForm: string;
  };
  aboutSection: {
    eyebrow: string;
    title: string;
    body: string;
    customerCardTitle: string;
    customerCardBody: string;
    agentCardTitle: string;
    agentCardBody: string;
    step1Title: string;
    step1Body: string;
    step2Title: string;
    step2Body: string;
    step3Title: string;
    step3Body: string;
  };
  socialSection: {
    badge: string;
    title: string;
    subtitle: string;
    allFeeds: string;
    publishSync: string;
    viewPost: string;
  };
  contactSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    helpline: string;
    email: string;
    office: string;
    careersBadge: string;
    careersTitle: string;
    careersBody: string;
    joinBtn: string;
    applyCustomerBtn: string;
  };
  footer: {
    tagline: string;
    verticalsHeading: string;
    portalsHeading: string;
    legalHeading: string;
    aadhaarNote: string;
    copyright: string;
    privacy: string;
    terms: string;
    grievance: string;
    joinUs: string;
  };
  applyPage: {
    badge: string;
    title: string;
    subtitle: string;
  };
  portals: {
    loginTitle: string;
    loginSub: string;
    customerWelcome: string;
    agentTitle: string;
    agentSub: string;
    adminTitle: string;
    adminSub: string;
  };
}

const EN: TranslationDictionary = {
  nav: {
    home: "Home",
    loans: "Loans",
    calculator: "EMI & KYC",
    about: "About",
    social: "Social Updates",
    contact: "Contact",
    portalLogin: "Portal Login",
    applyOnline: "Apply Online",
    customerPortal: "Customer Portal",
    agentDashboard: "Agent Dashboard",
    adminConsole: "Admin Console",
    signOut: "Sign Out",
    language: "Language",
  },
  hero: {
    trustPill: "PAN, Aadhaar & salary receipt KYC ready",
    headlineStart: "Trusted Financial Solutions,",
    headlineAccent: "Built with clarity and care",
    subtitle:
      "Time Matter Digital Finance Pvt. Ltd. offers transparent credit for Personal, Business, Home, Mortgage & Car Loans — backed by Smart EMI guidance and dedicated credit advisors.",
    exploreLabel: "Select a Loan Category",
    applyFor: "Apply for",
    checkEligibility: "Check EMI & Eligibility",
    agentDesk: "Agent / Employee Desk",
    interestRate: "Interest Rate",
    loanRange: "Loan Range",
    maxFoir: "Max FOIR Cap",
    turnaround: "Processing Time",
    startDigitalApp: "Start Digital Application",
  },
  trustBar: {
    kycTitle: "PAN & Aadhaar KYC",
    kycSub: "Checksum verified & masked",
    speedTitle: "24 – 48 Hr Processing",
    speedSub: "Direct credit desk review",
    agentTitle: "Agent Assisted Desk",
    agentSub: "Online & branch support",
    salaryTitle: "Salary Slip Auto-Fetch",
    salarySub: "Instant verified dossier",
  },
  loansSection: {
    eyebrow: "Core Lending Solutions",
    title: "Five Tailored Loan Verticals",
    subtitle:
      "Explore interest rate slabs, maximum eligibility limits, and required KYC documents for each credit product.",
    compareCta: "Compare & Apply Online",
    ticketSize: "Ticket Size",
    maxTenure: "Max Tenure",
    months: "Months",
    applyNow: "Apply Now",
    details: "View Details",
    close: "Close",
    cancel: "Cancel",
    requiredDocs: "Required KYC & Income Documents",
    rateBand: "Interest Rate Band",
    processingFee: "Processing Fee",
  },
  loanNames: {
    personal: "Personal Loan",
    business: "Business Loan",
    home: "Home Loan",
    mortgage: "Mortgage Loan (LAP)",
    car: "Car Loan",
  },
  calcSection: {
    eyebrow: "Interactive Financial Workbench",
    title: "Smart EMI Rate & KYC Loan Applicability",
    subtitle:
      "Estimate your monthly EMI, dynamic interest tier, and maximum eligible loan amount based on income, FOIR capacity, PAN, and Aadhaar readiness.",
    cardTitle: "Smart EMI & Eligibility Calculator",
    cardSub: "Instant FOIR + PAN & Aadhaar readiness computation",
    step1: "1. Choose Loan Category",
    monthlyIncome: "Monthly Net Income",
    existingEmi: "Existing Monthly EMIs",
    loanAmountNeeded: "Loan Amount Needed",
    tenureMonths: "Tenure (Months)",
    step2: "2. Instant KYC Check (Improves Eligibility & Rate)",
    panLabel: "PAN Card Number",
    aadhaarLabel: "Aadhaar Card (Optional Pre-Check)",
    salaryReadyLabel:
      "Salary receipt or income proof ready (adds +30 KYC confidence)",
    smartEmiLabel: "Monthly Smart EMI",
    maxApplicableLabel: "Max Loan Applicable",
    principal: "Principal",
    totalInterest: "Total Interest",
    totalPayable: "Total Payable",
    foirLoad: "FOIR Ratio",
    applyWithDetails: "Apply Online with These Details",
    useInForm: "Use These Numbers in Form",
  },
  aboutSection: {
    eyebrow: "About Time Matter",
    title: "Disciplined Digital Underwriting Meets Personal Advisory",
    body: "Headquartered in Mumbai, Time Matter Digital Finance Pvt. Ltd. brings together clean digital KYC verification, transparent EMI math, and dedicated credit advisors who guide every file through sanction and disbursal.",
    customerCardTitle: "Customer Portal",
    customerCardBody:
      "Track loan progress step by step, reuse verified salary receipts, and inspect your KYC readiness anytime.",
    agentCardTitle: "Employee & Agent CRM",
    agentCardBody:
      "Onboard walk-in clients, auto-fetch salary slips from the vault, and download verified customer dossiers.",
    step1Title: "Check Smart Eligibility",
    step1Body:
      "Know your exact monthly EMI and applicable loan cap using PAN, Aadhaar, and income.",
    step2Title: "Upload or Fetch KYC",
    step2Body:
      "Attach salary receipts once and reuse them across future loan applications.",
    step3Title: "Structured Disbursal",
    step3Body:
      "Dedicated credit specialists verify your file and guide sanction transparently.",
  },
  socialSection: {
    badge: "Live Instagram & Facebook Auto-Sync",
    title: "Official Social Updates & Announcements",
    subtitle:
      "New posts shared on our official Instagram or Facebook Page sync automatically to keep borrowers informed.",
    allFeeds: "All Updates",
    publishSync: "Manage / Test Sync",
    viewPost: "View Post",
  },
  contactSection: {
    eyebrow: "Mumbai Corporate Office",
    title: "Speak With Our Credit & Onboarding Desk",
    subtitle:
      "Reach out for structured Home, Business, or Mortgage financing guidance, or submit your employee joining dossier online.",
    helpline: "Direct Helpline",
    email: "Official Email",
    office: "Registered Office",
    careersBadge: "Careers & Agent Desk",
    careersTitle: "Join Time Matter Digital Finance",
    careersBody:
      "Credit advisors, relationship managers, and verification executives can apply online.",
    joinBtn: "Submit Employee Joining Form",
    applyCustomerBtn: "Apply for a Customer Loan",
  },
  footer: {
    tagline:
      "Trusted digital lending platform for Personal, Business, Home, Mortgage, and Car Finance across India.",
    verticalsHeading: "Loan Verticals",
    portalsHeading: "Portals & Tools",
    legalHeading: "Compliance & Trust",
    aadhaarNote:
      "Aadhaar inputs are validated via UIDAI Verhoeff checksum and masked (XXXX-XXXX-1234) across every interface.",
    copyright:
      "© 2026 Time Matter Digital Finance Pvt. Ltd. All rights reserved.",
    privacy: "Privacy & KYC Policy",
    terms: "Terms & Conditions",
    grievance: "Grievance Redressal",
    joinUs: "Careers / Join Us",
  },
  applyPage: {
    badge: "Direct Digital Application • Instant Agent Desk Sync",
    title: "Apply Online for Your Loan",
    subtitle:
      "Submit your application with PAN, masked Aadhaar, and Salary Receipt upload or vault auto-fetch.",
  },
  portals: {
    loginTitle: "Time Matter Portal Sign In",
    loginSub: "Select your role to access Customer, Agent, or Admin workspaces",
    customerWelcome: "Portfolio",
    agentTitle: "Customer Loan Dashboard & Document Vault",
    agentSub:
      "Inspect online customer applications, enter walk-in client data, and download verified KYC & salary receipts.",
    adminTitle: "Rates, Meta Social Sync & Security Audit",
    adminSub:
      "Configure loan rate slabs, test live Instagram/Facebook updates, and inspect audit logs.",
  },
};

const HI: TranslationDictionary = {
  nav: {
    home: "होम",
    loans: "लोन सेवाएं",
    calculator: "ईएमआई व पात्रता",
    about: "हमारे बारे में",
    social: "सोशल अपडेट्स",
    contact: "संपर्क",
    portalLogin: "पोर्टल लॉगिन",
    applyOnline: "ऑनलाइन आवेदन",
    customerPortal: "ग्राहक पोर्टल",
    agentDashboard: "एजेंट डैशबोर्ड",
    adminConsole: "एडमिन कंसोल",
    signOut: "लॉग आउट",
    language: "भाषा",
  },
  hero: {
    trustPill: "सत्यापित केवाईसी • पैन, आधार व सैलरी वॉल्ट",
    headlineStart: "विश्वसनीय डिजिटल लोन सेवाएं,",
    headlineAccent: "स्पष्टता और भरोसे के साथ",
    subtitle:
      "टाइम मैटर डिजिटल फाइनेंस प्रा. लि. पर्सनल, बिज़नेस, होम, मॉर्गेज और कार लोन के लिए पारदर्शी ब्याज दरें, स्मार्ट ईएमआई गणना और समर्पित एजेंट सहायता प्रदान करता है।",
    exploreLabel: "लोन श्रेणी चुनें",
    applyFor: "आवेदन करें:",
    checkEligibility: "ईएमआई और पात्रता जांचें",
    agentDesk: "एजेंट / कर्मचारी डेस्क",
    interestRate: "ब्याज दर",
    loanRange: "लोन सीमा",
    maxFoir: "अधिकतम FOIR सीमा",
    turnaround: "प्रोसेसिंग समय",
    startDigitalApp: "डिजिटल आवेदन शुरू करें",
  },
  trustBar: {
    kycTitle: "पैन व आधार केवाईसी",
    kycSub: "चेकसम सत्यापित व सुरक्षित",
    speedTitle: "24 – 48 घंटे प्रोसेसिंग",
    speedSub: "त्वरित क्रेडिट डेस्क समीक्षा",
    agentTitle: "एजेंट सहायता डेस्क",
    agentSub: "ऑनलाइन और शाखा सहयोग",
    salaryTitle: "सैलरी रसीद ऑटो-फ़ेच",
    salarySub: "त्वरित सत्यापित दस्तावेज़",
  },
  loansSection: {
    eyebrow: "प्रमुख ऋण समाधान",
    title: "पांच प्रमुख लोन उत्पाद",
    subtitle:
      "प्रत्येक लोन श्रेणी की ब्याज दर, अधिकतम लोन सीमा और आवश्यक केवाईसी दस्तावेज़ देखें।",
    compareCta: "तुलना करें व आवेदन करें",
    ticketSize: "लोन राशि",
    maxTenure: "अधिकतम अवधि",
    months: "महीने",
    applyNow: "आवेदन करें",
    details: "विवरण देखें",
    close: "बंद करें",
    cancel: "रद्द करें",
    requiredDocs: "आवश्यक केवाईसी व आय दस्तावेज़",
    rateBand: "ब्याज दर सीमा",
    processingFee: "प्रोसेसिंग शुल्क",
  },
  loanNames: {
    personal: "पर्सनल लोन",
    business: "बिज़नेस लोन",
    home: "होम लोन",
    mortgage: "मॉर्गेज लोन (LAP)",
    car: "कार लोन",
  },
  calcSection: {
    eyebrow: "स्मार्ट वित्तीय कैलकुलेटर",
    title: "स्मार्ट ईएमआई दर और केवाईसी लोन पात्रता",
    subtitle:
      "अपनी मासिक आय, मौजूदा ईएमआई, पैन और आधार की स्थिति के आधार पर सटीक ईएमआई और अधिकतम लोन पात्रता जानें।",
    cardTitle: "स्मार्ट ईएमआई व पात्रता कैलकुलेटर",
    cardSub: "तत्काल FOIR + पैन व आधार सत्यापन गणना",
    step1: "1. लोन प्रकार चुनें",
    monthlyIncome: "मासिक शुद्ध आय",
    existingEmi: "मौजूदा मासिक ईएमआई",
    loanAmountNeeded: "आवश्यक लोन राशि",
    tenureMonths: "अवधि (महीने)",
    step2: "2. त्वरित केवाईसी जांच (बेहतर दर व पात्रता के लिए)",
    panLabel: "पैन कार्ड नंबर",
    aadhaarLabel: "आधार कार्ड (वैकल्पिक पूर्व-जांच)",
    salaryReadyLabel:
      "सैलरी रसीद / आय प्रमाण तैयार है (100% केवाईसी स्कोर)",
    smartEmiLabel: "मासिक स्मार्ट ईएमआई",
    maxApplicableLabel: "अधिकतम पात्र लोन",
    principal: "मूलधन",
    totalInterest: "कुल ब्याज",
    totalPayable: "कुल देय राशि",
    foirLoad: "FOIR अनुपात",
    applyWithDetails: "इन्हीं विवरणों के साथ आवेदन करें",
    useInForm: "फॉर्म में यही डेटा भरें",
  },
  aboutSection: {
    eyebrow: "हमारे बारे में",
    title: "आधुनिक डिजिटल जांच और अनुभवी क्रेडिट सलाह",
    body: "मुंबई स्थित टाइम मैटर डिजिटल फाइनेंस प्रा. लि. त्वरित डिजिटल केवाईसी जांच, पारदर्शी ईएमआई गणना और समर्पित एजेंट सहयोग के माध्यम से लोन स्वीकृति को सरल बनाता है।",
    customerCardTitle: "ग्राहक पोर्टल",
    customerCardBody:
      "अपने आवेदन की लाइव स्थिति देखें, सैलरी रसीद सुरक्षित रखें और केवाईसी स्कोर जांचें।",
    agentCardTitle: "कर्मचारी व एजेंट CRM",
    agentCardBody:
      "वॉक-इन ग्राहकों का डेटा भरें, सैलरी रसीद स्वतः फ़ेच करें और सत्यापित दस्तावेज़ डाउनलोड करें।",
    step1Title: "पात्रता जांचें",
    step1Body:
      "पैन, आधार और आय के आधार पर अपनी ईएमआई व लोन सीमा पहले ही जान लें।",
    step2Title: "केवाईसी अपलोड / फ़ेच",
    step2Body:
      "सैलरी रसीद एक बार अपलोड करें और नए आवेदनों में तुरंत उपयोग करें।",
    step3Title: "तेज़ स्वीकृति",
    step3Body:
      "हमारे क्रेडिट विशेषज्ञ आपके दस्तावेज़ जांचकर पारदर्शी स्वीकृति दिलाते हैं।",
  },
  socialSection: {
    badge: "लाइव इंस्टाग्राम व फेसबुक ऑटो-सिंक",
    title: "आधिकारिक सोशल अपडेट्स व नई दरें",
    subtitle:
      "हमारे आधिकारिक इंस्टाग्राम या फेसबुक पेज पर पोस्ट किए जाने वाले अपडेट यहां अपने आप दिखाई देते हैं।",
    allFeeds: "सभी अपडेट्स",
    publishSync: "सिंक प्रबंधित करें",
    viewPost: "पोस्ट देखें",
  },
  contactSection: {
    eyebrow: "मुंबई मुख्य कार्यालय",
    title: "हमारी क्रेडिट और ऑनबोर्डिंग टीम से जुड़ें",
    subtitle:
      "होम, बिज़नेस या मॉर्गेज लोन की जानकारी के लिए संपर्क करें या कर्मचारी जॉइनिंग फॉर्म भरें।",
    helpline: "हेल्पलाइन नंबर",
    email: "आधिकारिक ईमेल",
    office: "पंजीकृत कार्यालय",
    careersBadge: "करियर व एजेंट डेस्क",
    careersTitle: "टाइम मैटर डिजिटल फाइनेंस से जुड़ें",
    careersBody:
      "क्रेडिट सलाहकार और रिलेशनशिप मैनेजर ऑनलाइन जॉइनिंग आवेदन जमा कर सकते हैं।",
    joinBtn: "कर्मचारी जॉइनिंग फॉर्म भरें",
    applyCustomerBtn: "ग्राहक लोन के लिए आवेदन करें",
  },
  footer: {
    tagline:
      "पर्सनल, बिज़नेस, होम, मॉर्गेज और कार लोन के लिए विश्वसनीय डिजिटल फाइनेंस प्लेटफॉर्म।",
    verticalsHeading: "लोन सेवाएं",
    portalsHeading: "पोर्टल व टूल्स",
    legalHeading: "नियम व सुरक्षा",
    aadhaarNote:
      "आधार नंबर UIDAI वेरहोफ़ चेकसम से जांचे जाते हैं और सभी स्क्रीन पर मास्क्ड (XXXX-XXXX-1234) रहते हैं।",
    copyright: "© 2026 टाइम मैटर डिजिटल फाइनेंस प्रा. लि. सर्वाधिकार सुरक्षित।",
    privacy: "गोपनीयता व केवाईसी नीति",
    terms: "नियम व शर्तें",
    grievance: "शिकायत निवारण",
    joinUs: "करियर / जुड़ें",
  },
  applyPage: {
    badge: "सीधा डिजिटल आवेदन • एजेंट डैशबोर्ड सिंक",
    title: "ऑनलाइन लोन आवेदन करें",
    subtitle:
      "पैन, मास्क्ड आधार और सैलरी रसीद अपलोड या वॉल्ट ऑटो-फ़ेच के साथ अपना आवेदन जमा करें।",
  },
  portals: {
    loginTitle: "टाइम मैटर पोर्टल लॉगिन",
    loginSub: "ग्राहक, एजेंट या एडमिन डैशबोर्ड के लिए भूमिका चुनें",
    customerWelcome: "स्वागत है",
    agentTitle: "ग्राहक लोन डैशबोर्ड व दस्तावेज़ वॉल्ट",
    agentSub:
      "ऑनलाइन ग्राहक आवेदन देखें, वॉक-इन डेटा भरें और सैलरी व केवाईसी दस्तावेज़ डाउनलोड करें।",
    adminTitle: "ब्याज दरें, सोशल सिंक व सुरक्षा ऑडिट",
    adminSub:
      "लोन दरें बदलें, इंस्टाग्राम/फेसबुक ऑटो-सिंक टेस्ट करें और ऑडिट लॉग देखें।",
  },
};

const MR: TranslationDictionary = {
  nav: {
    home: "मुख्यपृष्ठ",
    loans: "कर्ज सेवा",
    calculator: "ईएमआय व पात्रता",
    about: "आमच्याविषयी",
    social: "सोशल अपडेट्स",
    contact: "संपर्क",
    portalLogin: "पोर्टल लॉगिन",
    applyOnline: "ऑनलाइन अर्ज करा",
    customerPortal: "ग्राहक पोर्टल",
    agentDashboard: "एजंट डॅशबोर्ड",
    adminConsole: "अॅडमिन कन्सोल",
    signOut: "बाहेर पडा",
    language: "भाषा",
  },
  hero: {
    trustPill: "सत्यापित केवायसी • पॅन, आधार व सॅलरी व्हॉल्ट",
    headlineStart: "विश्वासार्ह डिजिटल कर्ज सेवा,",
    headlineAccent: "पारदर्शकता आणि अचूकतेसह",
    subtitle:
      "टाइम मॅटर डिजिटल फायनान्स प्रा. लि. पर्सनल, बिझनेस, होम, मॉर्गेज आणि कार कर्जासाठी स्मार्ट ईएमआय मार्गदर्शन व समर्पित एजंट मदत देते.",
    exploreLabel: "कर्जाचा प्रकार निवडा",
    applyFor: "अर्ज करा:",
    checkEligibility: "ईएमआय व पात्रता तपासा",
    agentDesk: "एजंट / कर्मचारी डेस्क",
    interestRate: "व्याज दर",
    loanRange: "कर्ज मर्यादा",
    maxFoir: "कमाल FOIR मर्यादा",
    turnaround: "प्रक्रिया वेळ",
    startDigitalApp: "डिजिटल अर्ज सुरू करा",
  },
  trustBar: {
    kycTitle: "पॅन व आधार केवायसी",
    kycSub: "चेकसमद्वारे सुरक्षित तपासणी",
    speedTitle: "२४ – ४८ तास प्रक्रिया",
    speedSub: "जलद क्रेडिट डेस्क पुनरावलोकन",
    agentTitle: "एजंट सहाय्य डेस्क",
    agentSub: "ऑनलाइन व प्रत्यक्ष मदत",
    salaryTitle: "सॅलरी स्लिप ऑटो-फेच",
    salarySub: "तात्काळ सत्यापित कागदपत्रे",
  },
  loansSection: {
    eyebrow: "प्रमुख कर्ज उत्पादने",
    title: "पाच विशेष कर्ज योजना",
    subtitle:
      "प्रत्येक कर्जासाठी व्याज दर, कमाल मर्यादा आणि आवश्यक केवायसी कागदपत्रे तपासा.",
    compareCta: "तुलना करा व अर्ज करा",
    ticketSize: "कर्ज रक्कम",
    maxTenure: "कमाल कालावधी",
    months: "महिने",
    applyNow: "अर्ज करा",
    details: "तपशील पहा",
    close: "बंद करा",
    cancel: "रद्द करा",
    requiredDocs: "आवश्यक केवायसी व उत्पन्न कागदपत्रे",
    rateBand: "व्याज दर श्रेणी",
    processingFee: "प्रोसेसिंग शुल्क",
  },
  loanNames: {
    personal: "वैयक्तिक कर्ज (Personal)",
    business: "व्यवसाय कर्ज (Business)",
    home: "गृहकर्ज (Home)",
    mortgage: "मॉर्गेज कर्ज (LAP)",
    car: "कार कर्ज (Car)",
  },
  calcSection: {
    eyebrow: "स्मार्ट आर्थिक कॅल्क्युलेटर",
    title: "स्मार्ट ईएमआय दर व केवायसी कर्ज पात्रता",
    subtitle:
      "तुमचे मासिक उत्पन्न, सध्याचे ईएमआय, पॅन आणि आधार तपासणीनुसार ईएमआय व कमाल पात्र कर्ज जाणून घ्या.",
    cardTitle: "स्मार्ट ईएमआय व पात्रता कॅल्क्युलेटर",
    cardSub: "तात्काळ FOIR + पॅन व आधार तपासणी",
    step1: "१. कर्ज प्रकार निवडा",
    monthlyIncome: "मासिक निव्वळ उत्पन्न",
    existingEmi: "सध्याचे मासिक ईएमआय",
    loanAmountNeeded: "हवी असलेली कर्ज रक्कम",
    tenureMonths: "कालावधी (महिने)",
    step2: "२. त्वरित केवायसी तपासणी",
    panLabel: "पॅन कार्ड क्रमांक",
    aadhaarLabel: "आधार कार्ड (पर्यायी पूर्व-तपासणी)",
    salaryReadyLabel: "पगार पावती तयार आहे (१००% केवायसी स्कोअर)",
    smartEmiLabel: "मासिक स्मार्ट ईएमआय",
    maxApplicableLabel: "कमाल पात्र कर्ज",
    principal: "मुद्दल",
    totalInterest: "एकूण व्याज",
    totalPayable: "एकूण देय रक्कम",
    foirLoad: "FOIR प्रमाण",
    applyWithDetails: "याच तपशिलासह ऑनलाइन अर्ज करा",
    useInForm: "फॉर्ममध्ये हा डेटा वापरा",
  },
  aboutSection: {
    eyebrow: "आमच्याविषयी",
    title: "आधुनिक डिजिटल तपासणी आणि तज्ज्ञ सल्ला",
    body: "मुंबईस्थित टाइम मॅटर डिजिटल फायनान्स प्रा. लि. अचूक केवायसी तपासणी, पारदर्शक ईएमआय गणित आणि अनुभवी क्रेडिट एजंटद्वारे जलद कर्ज मंजुरी देते.",
    customerCardTitle: "ग्राहक पोर्टल",
    customerCardBody:
      "कर्जाची स्थिती पहा, सॅलरी स्लिप जतन करा आणि केवायसी तपशील तपासा.",
    agentCardTitle: "कर्मचारी व एजंट CRM",
    agentCardBody:
      "ग्राहकांची नोंद करा, सॅलरी स्लिप ऑटो-फेच करा आणि कागदपत्रे डाउनलोड करा.",
    step1Title: "पात्रता तपासा",
    step1Body: "पॅन, आधार व उत्पन्नानुसार ईएमआय व कमाल मर्यादा पहा.",
    step2Title: "केवायसी अपलोड / फेच",
    step2Body: "पगार पावती एकदाच जोडून पुढील सर्व अर्जासाठी वापरा.",
    step3Title: "पारदर्शक मंजुरी",
    step3Body: "तज्ज्ञ क्रेडिट टीम कागदपत्रांची पडताळणी करून मंजुरी देते.",
  },
  socialSection: {
    badge: "लाइव्ह इंस्टाग्राम व फेसबुक ऑटो-सिंक",
    title: "अधिकृत सोशल अपडेट्स आणि घोषणा",
    subtitle:
      "आमच्या इंस्टाग्राम किंवा फेसबुक पेजवरील नवीन पोस्ट येथे आपोआप अपडेट होतात.",
    allFeeds: "सर्व अपडेट्स",
    publishSync: "सिंक व्यवस्थापित करा",
    viewPost: "पोस्ट पहा",
  },
  contactSection: {
    eyebrow: "मुंबई मुख्य कार्यालय",
    title: "आमच्या क्रेडिट व ऑनबोर्डिंग टीमशी संपर्क साधा",
    subtitle:
      "कर्ज सल्ल्यासाठी किंवा कंपनीत रुजू होण्यासाठी खालील माध्यमातून संपर्क करा.",
    helpline: "हेल्पलाइन",
    email: "अधिकृत ईमेल",
    office: "नोंदणीकृत पत्ता",
    careersBadge: "करिअर व एजंट डेस्क",
    careersTitle: "टाइम मॅटर डिजिटल फायनान्समध्ये सामील व्हा",
    careersBody:
      "क्रेडिट सल्लागार आणि रिलेशनशिप मॅनेजर ऑनलाइन अर्ज करू शकतात.",
    joinBtn: "कर्मचारी जॉइनिंग फॉर्म भरा",
    applyCustomerBtn: "ग्राहक कर्जासाठी अर्ज करा",
  },
  footer: {
    tagline:
      "पर्सनल, बिझनेस, होम, मॉर्गेज आणि कार कर्जासाठी विश्वासार्ह डिजिटल फायनान्स मंच.",
    verticalsHeading: "कर्ज प्रकार",
    portalsHeading: "पोर्टल्स",
    legalHeading: "नियम व गोपनीयता",
    aadhaarNote:
      "आधार क्रमांक UIDAI चेकसमद्वारे तपासले जातात आणि सर्वत्र मास्क (XXXX-XXXX-1234) केले जातात.",
    copyright: "© 2026 टाइम मॅटर डिजिटल फायनान्स प्रा. लि. सर्व हक्क राखीव.",
    privacy: "गोपनीयता व केवायसी धोरण",
    terms: "अटी व शर्ती",
    grievance: "तक्रार निवारण",
    joinUs: "करिअर / सामील व्हा",
  },
  applyPage: {
    badge: "थेट डिजिटल अर्ज • एजंट डॅशबोर्ड सिंक",
    title: "ऑनलाइन कर्ज अर्ज भरा",
    subtitle:
      "पॅन, मास्क्ड आधार आणि सॅलरी स्लिप अपलोड किंवा ऑटो-फेचसह अर्ज सादर करा.",
  },
  portals: {
    loginTitle: "टाइम मॅटर पोर्टल लॉगिन",
    loginSub: "ग्राहक, एजंट किंवा अॅडमिन पोर्टलसाठी भूमिका निवडा",
    customerWelcome: "स्वागत आहे",
    agentTitle: "ग्राहक कर्ज डॅशबोर्ड व कागदपत्र व्हॉल्ट",
    agentSub:
      "ऑनलाइन अर्ज पहा, नवीन ग्राहक माहिती भरा आणि केवायसी व सॅलरी स्लिप डाउनलोड करा.",
    adminTitle: "दर, सोशल सिंक आणि सुरक्षा ऑडिट",
    adminSub:
      "व्याज दर बदला, इंस्टाग्राम/फेसबुक सिंक तपासा आणि ऑडिट नोंदी पहा.",
  },
};

const GU: TranslationDictionary = {
  nav: {
    home: "હોમ",
    loans: "લોન સેવાઓ",
    calculator: "EMI અને પાત્રતા",
    about: "અમારા વિશે",
    social: "સોશિયલ અપડેટ્સ",
    contact: "સંપર્ક",
    portalLogin: "પોર્ટલ લોગિન",
    applyOnline: "ઓનલાઇન અરજી",
    customerPortal: "ગ્રાહક પોર્ટલ",
    agentDashboard: "એજન્ટ ડેશબોર્ડ",
    adminConsole: "એડમિન કન્સોલ",
    signOut: "લોગ આઉટ",
    language: "ભાષા",
  },
  hero: {
    trustPill: "ચકાસાયેલ KYC • PAN, આધાર અને સેલેરી વોલ્ટ",
    headlineStart: "વિશ્વસનીય ડિજિટલ લોન સેવાઓ,",
    headlineAccent: "પારદર્શિતા અને ભરોસા સાથે",
    subtitle:
      "ટાઇમ મેટર ડિજિટલ ફાઇનાન્સ પ્રા. લિ. પર્સનલ, બિઝનેસ, હોમ, મોર્ગેજ અને કાર લોન માટે સ્માર્ટ EMI ગણતરી અને એજન્ટ સહાય પૂરી પાડે છે.",
    exploreLabel: "લોન પ્રકાર પસંદ કરો",
    applyFor: "અરજી કરો:",
    checkEligibility: "EMI અને પાત્રતા તપાસો",
    agentDesk: "એજન્ટ / કર્મચારી ડેસ્ક",
    interestRate: "વ્યાજ દર",
    loanRange: "લોન મર્યાદા",
    maxFoir: "મહત્તમ FOIR",
    turnaround: "પ્રોસેસિંગ સમય",
    startDigitalApp: "ડિજિટલ અરજી શરૂ કરો",
  },
  trustBar: {
    kycTitle: "PAN અને આધાર KYC",
    kycSub: "ચેકસમ દ્વારા સુરક્ષિત ચકાસણી",
    speedTitle: "24 – 48 કલાકમાં પ્રક્રિયા",
    speedSub: "ઝડપી ક્રેડિટ ડેસ્ક સમીક્ષા",
    agentTitle: "એજન્ટ સહાય ડેસ્ક",
    agentSub: "ઓનલાઇન અને શાખા સહયોગ",
    salaryTitle: "સેલેરી સ્લિપ ઓટો-ફેચ",
    salarySub: "તાત્કાલિક ચકાસાયેલ ફાઇલ",
  },
  loansSection: {
    eyebrow: "મુખ્ય લોન સોલ્યુશન્સ",
    title: "પાંચ ખાસ લોન સેવાઓ",
    subtitle:
      "દરેક લોન માટે વ્યાજ દર, મહત્તમ રકમ અને જરૂરી KYC દસ્તાવેજો જુઓ.",
    compareCta: "સરખામણી અને અરજી",
    ticketSize: "લોન રકમ",
    maxTenure: "મહત્તમ મુદત",
    months: "મહિના",
    applyNow: "અરજી કરો",
    details: "વિગતો જુઓ",
    close: "બંધ કરો",
    cancel: "રદ કરો",
    requiredDocs: "જરૂરી KYC અને આવક દસ્તાવેજો",
    rateBand: "વ્યાજ દર શ્રેણી",
    processingFee: "પ્રોસેસિંગ ફી",
  },
  loanNames: {
    personal: "પર્સનલ લોન",
    business: "બિઝનેસ લોન",
    home: "હોમ લોન",
    mortgage: "મોર્ગેજ લોન (LAP)",
    car: "કાર લોન",
  },
  calcSection: {
    eyebrow: "સ્માર્ટ ફાઇનાન્સિયલ કેલ્ક્યુલેટર",
    title: "સ્માર્ટ EMI દર અને KYC લોન પાત્રતા",
    subtitle:
      "માસિક આવક, ચાલુ EMI, PAN અને આધાર તપાસના આધારે તમારી EMI અને મહત્તમ લોન પાત્રતા જાણો.",
    cardTitle: "સ્માર્ટ EMI અને પાત્રતા કેલ્ક્યુલેટર",
    cardSub: "તાત્કાલિક FOIR + PAN અને આધાર ગણતરી",
    step1: "1. લોન શ્રેણી પસંદ કરો",
    monthlyIncome: "માસિક ચોખ્ખી આવક",
    existingEmi: "હાલના માસિક EMI",
    loanAmountNeeded: "જરૂરી લોન રકમ",
    tenureMonths: "મુદત (મહિના)",
    step2: "2. તાત્કાલિક KYC તપાસ",
    panLabel: "PAN કાર્ડ નંબર",
    aadhaarLabel: "આધાર કાર્ડ (વૈકલ્પિક તપાસ)",
    salaryReadyLabel: "સેલેરી રસીદ તૈયાર છે (100% KYC સ્કોર)",
    smartEmiLabel: "માસિક સ્માર્ટ EMI",
    maxApplicableLabel: "મહત્તમ પાત્ર લોન",
    principal: "મૂળ રકમ",
    totalInterest: "કુલ વ્યાજ",
    totalPayable: "કુલ ચૂકવવાની રકમ",
    foirLoad: "FOIR ગુણોત્તર",
    applyWithDetails: "આ વિગતો સાથે અરજી કરો",
    useInForm: "ફોર્મમાં આ વિગતો ભરો",
  },
  aboutSection: {
    eyebrow: "અમારા વિશે",
    title: "આધુનિક ડિજિટલ તપાસ અને અનુભવી માર્ગદર્શન",
    body: "મુંબઈ સ્થિત ટાઇમ મેટર ડિજિટલ ફાઇનાન્સ પ્રા. લિ. સુરક્ષિત KYC તપાસ અને સમર્પિત ક્રેડિટ એજન્ટ્સ દ્વારા પારદર્શક લોન મંજૂરી આપે છે.",
    customerCardTitle: "ગ્રાહક પોર્ટલ",
    customerCardBody:
      "અરજીની સ્થિતિ જુઓ, સેલેરી સ્લિપ સાચવો અને KYC સ્કોર તપાસો.",
    agentCardTitle: "કર્મચારી અને એજન્ટ CRM",
    agentCardBody:
      "નવા ગ્રાહકોનો ડેટા ભરો, સેલેરી સ્લિપ ઓટો-ફેચ કરો અને ફાઇલો ડાઉનલોડ કરો.",
    step1Title: "પાત્રતા તપાસો",
    step1Body: "PAN, આધાર અને આવક મુજબ EMI અને લોન મર્યાદા જાણો.",
    step2Title: "KYC અપલોડ / ફેચ",
    step2Body: "સેલેરી રસીદ એકવાર અપલોડ કરી નવી અરજીઓમાં વાપરો.",
    step3Title: "ઝડપી મંજૂરી",
    step3Body: "અમારી ક્રેડિટ ટીમ દસ્તાવેજો તપાસી મંજૂરી પ્રક્રિયા પૂર્ણ કરે છે.",
  },
  socialSection: {
    badge: "લાઇવ ઇન્સ્ટાગ્રામ અને ફેસબુક ઓટો-સિંક",
    title: "સત્તાવાર સોશિયલ અપડેટ્સ",
    subtitle:
      "અમારા ઇન્સ્ટાગ્રામ અથવા ફેસબુક પેજ પર મૂકાયેલી નવી પોસ્ટ અહીં આપમેળે અપડેટ થાય છે.",
    allFeeds: "બધા અપડેટ્સ",
    publishSync: "સિંક મેનેજ કરો",
    viewPost: "પોસ્ટ જુઓ",
  },
  contactSection: {
    eyebrow: "મુંબઈ કોર્પોરેટ ઓફિસ",
    title: "અમારી ક્રેડિટ અને ઓનબોર્ડિંગ ટીમ સાથે જોડાઓ",
    subtitle:
      "લોન માર્ગદર્શન માટે સંપર્ક કરો અથવા કર્મચારી જોઇનિંગ ફોર્મ સબમિટ કરો.",
    helpline: "હેલ્પલાઇન",
    email: "સત્તાવાર ઇમેઇલ",
    office: "નોંધાયેલ સરનામું",
    careersBadge: "કારકિર્દી અને એજન્ટ ડેસ્ક",
    careersTitle: "ટાઇમ મેટર ડિજિટલ ફાઇનાન્સમાં જોડાઓ",
    careersBody:
      "ક્રેડિટ સલાહકારો અને રિલેશનશિપ મેનેજર્સ ઓનલાઇન અરજી કરી શકે છે.",
    joinBtn: "કર્મચારી જોઇનિંગ ફોર્મ ભરો",
    applyCustomerBtn: "ગ્રાહક લોન માટે અરજી કરો",
  },
  footer: {
    tagline:
      "પર્સનલ, બિઝનેસ, હોમ, મોર્ગેજ અને કાર લોન માટે વિશ્વસનીય ડિજિટલ ફાઇનાન્સ પ્લેટફોર્મ.",
    verticalsHeading: "લોન સેવાઓ",
    portalsHeading: "પોર્ટલ્સ",
    legalHeading: "નિયમો અને સુરક્ષા",
    aadhaarNote:
      "આધાર નંબર UIDAI ચેકસમથી ચકાસાય છે અને દરેક સ્ક્રીન પર માસ્ક (XXXX-XXXX-1234) રહે છે.",
    copyright: "© 2026 ટાઇમ મેટર ડિજિટલ ફાઇનાન્સ પ્રા. લિ. સર્વ હક સુરક્ષિત.",
    privacy: "પ્રાઇવસી અને KYC નીતિ",
    terms: "નિયમો અને શરતો",
    grievance: "ફરિયાદ નિવારણ",
    joinUs: "કારકિર્દી / જોડાઓ",
  },
  applyPage: {
    badge: "સીધી ડિજિટલ અરજી • એજન્ટ ડેશબોર્ડ સિંક",
    title: "ઓનલાઇન લોન અરજી કરો",
    subtitle:
      "PAN, માસ્ક્ડ આધાર અને સેલેરી સ્લિપ અપલોડ કે ઓટો-ફેચ સાથે અરજી સબમિટ કરો.",
  },
  portals: {
    loginTitle: "ટાઇમ મેટર પોર્ટલ લોગિન",
    loginSub: "ગ્રાહક, એજન્ટ અથવા એડમિન માટે ભૂમિકા પસંદ કરો",
    customerWelcome: "સ્વાગત છે",
    agentTitle: "ગ્રાહક લોન ડેશબોર્ડ અને ડોક્યુમેન્ટ વોલ્ટ",
    agentSub:
      "ઓનલાઇન અરજીઓ જુઓ, ગ્રાહક ડેટા ભરો અને KYC તથા સેલેરી રસીદો ડાઉનલોડ કરો.",
    adminTitle: "વ્યાજ દરો, સોશિયલ સિંક અને ઓડિટ",
    adminSub:
      "લોન દર બદલો, ઇન્સ્ટાગ્રામ/ફેસબુક સિંક ચકાસો અને ઓડિટ લોગ જુઓ.",
  },
};

const TA: TranslationDictionary = {
  nav: {
    home: "முகப்பு",
    loans: "கடன்கள்",
    calculator: "EMI & தகுதி",
    about: "எங்களை பற்றி",
    social: "சமூக புதுப்பிப்புகள்",
    contact: "தொடர்பு",
    portalLogin: "போர்டல் உள்நுழைவு",
    applyOnline: "ஆன்லைன் விண்ணப்பம்",
    customerPortal: "வாடிக்கையாளர் போர்டல்",
    agentDashboard: "முகவர் டாஷ்போர்டு",
    adminConsole: "நிர்வாக பகுதி",
    signOut: "வெளியேறு",
    language: "மொழி",
  },
  hero: {
    trustPill: "சரிபார்க்கப்பட்ட KYC • PAN, ஆதார் & சம்பள ரசீது",
    headlineStart: "நம்பகமான டிஜிட்டல் கடன் சேவைகள்,",
    headlineAccent: "தெளிவும் நம்பிக்கையும்",
    subtitle:
      "டைம் மேட்டர் டிஜிட்டல் ஃபைனான்ஸ் பிரைவேட் லிமிடெட் தனிநபர், வணிகம், வீடு, அடமானம் மற்றும் கார் கடன்களுக்கு ஸ்மார்ட் EMI வழிகாட்டலுடன் சேவை வழங்குகிறது.",
    exploreLabel: "கடன் வகையைத் தேர்ந்தெடுக்கவும்",
    applyFor: "விண்ணப்பிக்கவும்:",
    checkEligibility: "EMI & தகுதியை சரிபார்க்கவும்",
    agentDesk: "முகவர் / ஊழியர் பகுதி",
    interestRate: "வட்டி விகிதம்",
    loanRange: "கடன் வரம்பு",
    maxFoir: "அதிகபட்ச FOIR",
    turnaround: "செயலாக்க நேரம்",
    startDigitalApp: "டிஜிட்டல் விண்ணப்பம் தொடங்குக",
  },
  trustBar: {
    kycTitle: "PAN & ஆதார் KYC",
    kycSub: "மறைக்கப்பட்ட பாதுகாப்பான பதிவு",
    speedTitle: "24 – 48 மணி நேர செயலாக்கம்",
    speedSub: "நேரடி கடன் குழு ஆய்வு",
    agentTitle: "முகவர் உதவி மையம்",
    agentSub: "ஆன்லைன் மற்றும் கிளை உதவி",
    salaryTitle: "சம்பள ரசீது ஆட்டோ-ஃபெட்ச்",
    salarySub: "விரைவான ஊழியர் சரிபார்ப்பு",
  },
  loansSection: {
    eyebrow: "முக்கிய கடன் திட்டங்கள்",
    title: "ஐந்து சிறப்பு கடன் பிரிவுகள்",
    subtitle:
      "ஒவ்வொரு கடனுக்கான வட்டி விகிதம், அதிகபட்ச வரம்பு மற்றும் தேவையான KYC ஆவணங்களைப் பார்க்கவும்.",
    compareCta: "ஒப்பிட்டு விண்ணப்பிக்கவும்",
    ticketSize: "கடன் தொகை",
    maxTenure: "அதிகபட்ச காலம்",
    months: "மாதங்கள்",
    applyNow: "இப்போது விண்ணப்பிக்கவும்",
    details: "விவரங்கள்",
    close: "மூடு",
    cancel: "ரத்து செய்",
    requiredDocs: "தேவையான KYC மற்றும் வருமான ஆவணங்கள்",
    rateBand: "வட்டி விகித வரம்பு",
    processingFee: "செயலாக்க கட்டணம்",
  },
  loanNames: {
    personal: "தனிநபர் கடன்",
    business: "வணிக கடன்",
    home: "வீட்டு கடன்",
    mortgage: "அடமான கடன் (LAP)",
    car: "கார் கடன்",
  },
  calcSection: {
    eyebrow: "ஸ்மார்ட் நிதி கணிப்பான்",
    title: "ஸ்மார்ட் EMI விகிதம் & KYC கடன் தகுதி",
    subtitle:
      "உங்கள் மாத வருமானம், தற்போதைய EMI, PAN மற்றும் ஆதார் அடிப்படையில் சரியான EMI மற்றும் அதிகபட்ச கடனைக் கணக்கிடுங்கள்.",
    cardTitle: "ஸ்மார்ட் EMI & தகுதி கணிப்பான்",
    cardSub: "உடனடி FOIR + PAN & ஆதார் சரிபார்ப்பு",
    step1: "1. கடன் வகையைத் தேர்ந்தெடுக்கவும்",
    monthlyIncome: "மாத நிகர வருமானம்",
    existingEmi: "தற்போதைய மாத EMI",
    loanAmountNeeded: "தேவையான கடன் தொகை",
    tenureMonths: "கால அளவு (மாதங்கள்)",
    step2: "2. உடனடி KYC சரிபார்ப்பு",
    panLabel: "PAN கார்டு எண்",
    aadhaarLabel: "ஆதார் எண் (விருப்பத் தேர்வு)",
    salaryReadyLabel: "சம்பள ரசீது தயாராக உள்ளது (100% KYC மதிப்பெண்)",
    smartEmiLabel: "மாதாந்திர ஸ்மார்ட் EMI",
    maxApplicableLabel: "அதிகபட்ச கடன் தகுதி",
    principal: "அசல் தொகை",
    totalInterest: "மொத்த வட்டி",
    totalPayable: "மொத்த செலுத்த வேண்டிய தொகை",
    foirLoad: "FOIR விகிதம்",
    applyWithDetails: "இந்த விவரங்களுடன் விண்ணப்பிக்கவும்",
    useInForm: "படிவத்தில் இந்த எண்களைப் பயன்படுத்துக",
  },
  aboutSection: {
    eyebrow: "எங்களை பற்றி",
    title: "நவீன டிஜிட்டல் மதிப்பீடும் அனுபவ ஆலோசனையும்",
    body: "மும்பையைத் தலைமையிடமாகக் கொண்ட டைம் மேட்டர் டிஜிட்டல் ஃபைனான்ஸ் பிரைவேட் லிமிடெட் வெளிப்படையான KYC சரிபார்ப்பு மற்றும் அனுபவமுள்ள முகவர்கள் மூலம் விரைவான கடன் அனுமதி வழங்குகிறது.",
    customerCardTitle: "வாடிக்கையாளர் போர்டல்",
    customerCardBody:
      "விண்ணப்ப நிலையை உடனுக்குடன் காணவும், சம்பள ரசீதுகளை பாதுகாப்பாக சேமிக்கவும்.",
    agentCardTitle: "ஊழியர் & முகவர் CRM",
    agentCardBody:
      "வாடிக்கையாளர் விவரங்களைப் பதிவு செய்து, சம்பள ரசீதுகளை ஆட்டோ-ஃபெட்ச் செய்து பதிவிறக்கவும்.",
    step1Title: "தகுதியைச் சரிபார்க்கவும்",
    step1Body: "PAN, ஆதார் மற்றும் வருமானம் மூலம் EMI வரம்பை அறியவும்.",
    step2Title: "KYC பதிவேற்றம் / ஃபெட்ச்",
    step2Body: "சம்பள ரசீதை ஒருமுறை பதிவேற்றி அடுத்த கடன்களுக்கும் பயன்படுத்தவும்.",
    step3Title: "விரைவான ஒப்புதல்",
    step3Body: "எங்கள் கடன் குழு ஆவணங்களைச் சரிபார்த்து அனுமதி வழங்கும்.",
  },
  socialSection: {
    badge: "நேரடி இன்ஸ்டாகிராம் & ஃபேஸ்புக் ஆட்டோ-சிங்க்",
    title: "அதிகாரப்பூர்வ சமூக புதுப்பிப்புகள்",
    subtitle:
      "எங்கள் இன்ஸ்டாகிராம் மற்றும் ஃபேஸ்புக் பக்கங்களில் வெளியிடப்படும் பதிவுகள் இங்கே தானாகவே புதுப்பிக்கப்படும்.",
    allFeeds: "அனைத்து பதிவுகள்",
    publishSync: "சிங்க் நிர்வகிப்பு",
    viewPost: "பதிவைப் பார்",
  },
  contactSection: {
    eyebrow: "மும்பை தலைமை அலுவலகம்",
    title: "எங்கள் கடன் மற்றும் பணியாளர் குழுவுடன் இணையுங்கள்",
    subtitle:
      "கடன் ஆலோசனைக்கு தொடர்பு கொள்ளவும் அல்லது ஊழியர் விண்ணப்பத்தை சமர்ப்பிக்கவும்.",
    helpline: "உதவி எண்",
    email: "அதிகாரப்பூர்வ மின்னஞ்சல்",
    office: "அலுவலக முகவரி",
    careersBadge: "வேலைவாய்ப்பு & முகவர் பிரிவு",
    careersTitle: "டைம் மேட்டர் டிஜிட்டல் ஃபைனான்ஸில் இணையுங்கள்",
    careersBody:
      "கடன் ஆலோசகர்கள் மற்றும் உறவு மேலாளர்கள் ஆன்லைனில் விண்ணப்பிக்கலாம்.",
    joinBtn: "ஊழியர் விண்ணப்பப் படிவம்",
    applyCustomerBtn: "வாடிக்கையாளர் கடன் விண்ணப்பம்",
  },
  footer: {
    tagline:
      "தனிநபர், வணிகம், வீடு, அடமானம் மற்றும் கார் கடன்களுக்கான நம்பகமான டிஜிட்டல் நிதி தளம்.",
    verticalsHeading: "கடன் வகைகள்",
    portalsHeading: "போர்டல்கள்",
    legalHeading: "சட்டம் & பாதுகாப்பு",
    aadhaarNote:
      "ஆதார் எண்கள் UIDAI சரிபார்ப்புக்குப் பிறகு மறைக்கப்பட்டு (XXXX-XXXX-1234) பாதுகாக்கப்படுகின்றன.",
    copyright: "© 2026 டைம் மேட்டர் டிஜிட்டல் ஃபைனான்ஸ் பிரைவேட் லிமிடெட்.",
    privacy: "தனியுரிமை & KYC கொள்கை",
    terms: "விதிமுறைகள் & நிபந்தனைகள்",
    grievance: "குறை தீர்ப்பு",
    joinUs: "வேலைவாய்ப்பு / சேரவும்",
  },
  applyPage: {
    badge: "நேரடி டிஜிட்டல் விண்ணப்பம் • முகவர் ஒத்திசைவு",
    title: "ஆன்லைனில் கடனுக்கு விண்ணப்பிக்கவும்",
    subtitle:
      "PAN, மறைக்கப்பட்ட ஆதார் மற்றும் சம்பள ரசீது பதிவேற்றம் அல்லது ஆட்டோ-ஃபெட்ச் மூலம் விண்ணப்பிக்கவும்.",
  },
  portals: {
    loginTitle: "டைம் மேட்டர் போர்டல் உள்நுழைவு",
    loginSub: "வாடிக்கையாளர், முகவர் அல்லது நிர்வாகி பகுதியைத் தேர்ந்தெடுக்கவும்",
    customerWelcome: "நல்வரவு",
    agentTitle: "வாடிக்கையாளர் கடன் டாஷ்போர்டு & ஆவணப் பெட்டகம்",
    agentSub:
      "ஆன்லைன் விண்ணப்பங்களைப் பார்வையிடவும், புதிய விவரங்களைப் பதிவு செய்யவும், KYC & சம்பள ரசீதுகளைப் பதிவிறக்கவும்.",
    adminTitle: "வட்டி விகிதம், சமூக சிங்க் & பாதுகாப்பு தணிக்கை",
    adminSub:
      "வட்டி விகிதங்களை மாற்றவும், இன்ஸ்டாகிராம்/ஃபேஸ்புக் சிங்க் சோதனை செய்யவும்.",
  },
};

const TE: TranslationDictionary = {
  nav: {
    home: "హోమ్",
    loans: "రుణాలు",
    calculator: "EMI & అర్హత",
    about: "మా గురించి",
    social: "సోషల్ అప్‌డేట్స్",
    contact: "సంప్రదించండి",
    portalLogin: "పోర్టల్ లాగిన్",
    applyOnline: "ఆన్‌లైన్ దరఖాస్తు",
    customerPortal: "కస్టమర్ పోర్టల్",
    agentDashboard: "ఏజెంట్ డ్యాష్‌బోర్డ్",
    adminConsole: "అడ్మిన్ కన్సోల్",
    signOut: "లాగ్ అవుట్",
    language: "భాష",
  },
  hero: {
    trustPill: "ధృవీకరించబడిన KYC • PAN, ఆధార్ & శాలరీ వాల్ట్",
    headlineStart: "విశ్వసనీయ డిజిటల్ రుణ సేవలు,",
    headlineAccent: "పారదర్శకత మరియు నమ్మకంతో",
    subtitle:
      "టైమ్ మ్యాటర్ డిజిటల్ ఫైనాన్స్ ప్రై. లి. పర్సనల్, బిజినెస్, హోమ్, మార్ట్‌గేజ్ మరియు కార్ లోన్‌ల కోసం స్మార్ట్ EMI గైడెన్స్ మరియు ఏజెంట్ సహాయాన్ని అందిస్తుంది.",
    exploreLabel: "రుణ రకాన్ని ఎంచుకోండి",
    applyFor: "దరఖాస్తు చేయండి:",
    checkEligibility: "EMI & అర్హతను తనిఖీ చేయండి",
    agentDesk: "ఏజెంట్ / ఉద్యోగి డెస్క్",
    interestRate: "వడ్డీ రేటు",
    loanRange: "రుణ పరిమితి",
    maxFoir: "గరిష్ట FOIR",
    turnaround: "ప్రాసెసింగ్ సమయం",
    startDigitalApp: "డిజిటల్ దరఖాస్తు ప్రారంభించండి",
  },
  trustBar: {
    kycTitle: "PAN & ఆధార్ KYC",
    kycSub: "చెక్‌సమ్‌తో సురక్షిత తనిఖీ",
    speedTitle: "24 – 48 గంటల ప్రాసెసింగ్",
    speedSub: "వేగవంతమైన క్రెడిట్ డెస్క్ సమీక్ష",
    agentTitle: "ఏజెంట్ సహాయ డెస్క్",
    agentSub: "ఆన్‌లైన్ & బ్రాంచ్ సపోర్ట్",
    salaryTitle: "శాలరీ స్లిప్ ఆటో-ఫెచ్",
    salarySub: "వెంటనే ధృవీకరించే ఫైల్",
  },
  loansSection: {
    eyebrow: "ప్రధాన రుణ సేవలు",
    title: "ఐదు ప్రత్యేక రుణ విభాగాలు",
    subtitle:
      "ప్రతి రుణానికి సంబంధించిన వడ్డీ రేటు, గరిష్ట పరిమితి మరియు అవసరమైన KYC పత్రాలను చూడండి.",
    compareCta: "సరిపోల్చి దరఖాస్తు చేయండి",
    ticketSize: "రుణ మొత్తం",
    maxTenure: "గరిష్ట కాలపరిమితి",
    months: "నెలలు",
    applyNow: "దరఖాస్తు చేయండి",
    details: "వివరాలు చూడండి",
    close: "మూసివేయి",
    cancel: "రద్దు చేయి",
    requiredDocs: "అవసరమైన KYC & ఆదాయ పత్రాలు",
    rateBand: "వడ్డీ రేటు శ్రేణి",
    processingFee: "ప్రాసెసింగ్ ఫీజు",
  },
  loanNames: {
    personal: "పర్సనల్ లోన్",
    business: "బిజినెస్ లోన్",
    home: "హోమ్ లోన్",
    mortgage: "మార్ట్‌గేజ్ లోన్ (LAP)",
    car: "కార్ లోన్",
  },
  calcSection: {
    eyebrow: "స్మార్ట్ ఫైనాన్షియల్ క్యాలిక్యులేటర్",
    title: "స్మార్ట్ EMI రేటు & KYC రుణ అర్హత",
    subtitle:
      "మీ నెలవారీ ఆదాయం, ప్రస్తుత EMIలు, PAN మరియు ఆధార్ తనిఖీ ద్వారా ఖచ్చితమైన EMI మరియు గరిష్ట రుణాన్ని తెలుసుకోండి.",
    cardTitle: "స్మార్ట్ EMI & అర్హత క్యాలిక్యులేటర్",
    cardSub: "తక్షణ FOIR + PAN & ఆధార్ గణన",
    step1: "1. రుణ విభాగాన్ని ఎంచుకోండి",
    monthlyIncome: "నెలవారీ నికర ఆదాయం",
    existingEmi: "ప్రస్తుత నెలవారీ EMIలు",
    loanAmountNeeded: "అవసరమైన రుణ మొత్తం",
    tenureMonths: "కాలపరిమితి (నెలలు)",
    step2: "2. తక్షణ KYC తనిఖీ",
    panLabel: "PAN కార్డ్ నంబర్",
    aadhaarLabel: "ఆధార్ కార్డ్ (ఐచ్ఛిక తనిఖీ)",
    salaryReadyLabel: "శాలరీ రసీదు సిద్ధంగా ఉంది (100% KYC స్కోర్)",
    smartEmiLabel: "నెలవారీ స్మార్ట్ EMI",
    maxApplicableLabel: "గరిష్ట రుణ అర్హత",
    principal: "అసలు మొత్తం",
    totalInterest: "మొత్తం వడ్డీ",
    totalPayable: "మొత్తం చెల్లించాల్సింది",
    foirLoad: "FOIR నిష్పత్తి",
    applyWithDetails: "ఈ వివరాలతో ఆన్‌లైన్ దరఖాస్తు చేయండి",
    useInForm: "ఫారమ్‌లో ఈ సంఖ్యలను వాడండి",
  },
  aboutSection: {
    eyebrow: "మా గురించి",
    title: "ఆధునిక డిజిటల్ పరిశీలన మరియు నిపుణుల సలహా",
    body: "ముంబై కేంద్రంగా పనిచేస్తున్న టైమ్ మ్యాటర్ డిజిటల్ ఫైనాన్స్ ప్రై. లి. సురక్షిత KYC తనిఖీ మరియు అంకితమైన క్రెడిట్ ఏజెంట్ల ద్వారా పారదర్శకంగా రుణ మంజూరు అందిస్తుంది.",
    customerCardTitle: "కస్టమర్ పోర్టల్",
    customerCardBody:
      "దరఖాస్తు స్థితిని చూడండి, శాలరీ రసీదులను భద్రపరచండి మరియు KYC స్కోర్ తనిఖీ చేయండి.",
    agentCardTitle: "ఉద్యోగి & ఏజెంట్ CRM",
    agentCardBody:
      "కస్టమర్ డేటాను నమోదు చేయండి, శాలరీ రసీదులను ఆటో-ఫెచ్ చేసి డౌన్‌లోడ్ చేయండి.",
    step1Title: "అర్హత తనిఖీ",
    step1Body: "PAN, ఆధార్ మరియు ఆదాయం ఆధారంగా EMI పరిమితిని తెలుసుకోండి.",
    step2Title: "KYC అప్‌లోడ్ / ఫెచ్",
    step2Body: "శాలరీ రసీదును ఒకసారి అప్‌లోడ్ చేసి భవిష్యత్ రుణాలలో వాడండి.",
    step3Title: "వేగవంతమైన మంజూరు",
    step3Body: "మా క్రెడిట్ బృందం పత్రాలను పరిశీలించి మంజూరు చేస్తుంది.",
  },
  socialSection: {
    badge: "లైవ్ ఇన్‌స్టాగ్రామ్ & ఫేస్‌బుక్ ఆటో-సింక్",
    title: "అధికారిక సోషల్ అప్‌డేట్స్",
    subtitle:
      "మా ఇన్‌స్టాగ్రామ్ లేదా ఫేస్‌బుక్ పేజీలో పోస్ట్ చేసిన అప్‌డేట్స్ ఇక్కడ వెంటనే కనిపిస్తాయి.",
    allFeeds: "అన్ని అప్‌డేట్స్",
    publishSync: "సింక్ నిర్వహించండి",
    viewPost: "పోస్ట్ చూడండి",
  },
  contactSection: {
    eyebrow: "ముంబై ప్రధాన కార్యాలయం",
    title: "మా క్రెడిట్ & ఆన్‌బోర్డింగ్ బృందంతో మాట్లాడండి",
    subtitle:
      "రుణ సలహా కోసం సంప్రదించండి లేదా ఉద్యోగి జాయినింగ్ ఫారమ్ సమర్పించండి.",
    helpline: "హెల్ప్‌లైన్",
    email: "అధికారిక ఇమెయిల్",
    office: "కార్యాలయ చిరునామా",
    careersBadge: "కెరీర్ & ఏజెంట్ డెస్క్",
    careersTitle: "టైమ్ మ్యాటర్ డిజిటల్ ఫైనాన్స్‌లో చేరండి",
    careersBody:
      "క్రెడిట్ సలహాదారులు మరియు రిలేషన్‌షిప్ మేనేజర్లు ఆన్‌లైన్‌లో దరఖాస్తు చేయవచ్చు.",
    joinBtn: "ఉద్యోగి జాయినింగ్ ఫారమ్",
    applyCustomerBtn: "కస్టమర్ లోన్ కోసం దరఖాస్తు",
  },
  footer: {
    tagline:
      "పర్సనల్, బిజినెస్, హోమ్, మార్ట్‌గేజ్ మరియు కార్ లోన్‌ల కోసం విశ్వసనీయ డిజిటల్ ఫైనాన్స్ వేదిక.",
    verticalsHeading: "రుణ రకాలు",
    portalsHeading: "పోర్టల్స్",
    legalHeading: "నిబంధనలు & భద్రత",
    aadhaarNote:
      "ఆధార్ నంబర్లు UIDAI చెక్‌సమ్‌తో పరిశీలించబడి అన్ని స్క్రీన్‌లలో మాస్క్ (XXXX-XXXX-1234) చేయబడతాయి.",
    copyright: "© 2026 టైమ్ మ్యాటర్ డిజిటల్ ఫైనాన్స్ ప్రై. లి. సర్వ హక్కులు ప్రత్యేకించబడినవి.",
    privacy: "గోప్యత & KYC విధానం",
    terms: "నిబంధనలు & షరతులు",
    grievance: "ఫిర్యాదుల పరిష్కారం",
    joinUs: "కెరీర్ / చేరండి",
  },
  applyPage: {
    badge: "నేరుగా డిజిటల్ దరఖాస్తు • ఏజెంట్ డ్యాష్‌బోర్డ్ సింక్",
    title: "ఆన్‌లైన్ లోన్ దరఖాస్తు చేయండి",
    subtitle:
      "PAN, మాస్క్ చేసిన ఆధార్ మరియు శాలరీ రసీదు అప్‌లోడ్ లేదా ఆటో-ఫెచ్‌తో దరఖాస్తు చేయండి.",
  },
  portals: {
    loginTitle: "టైమ్ మ్యాటర్ పోర్టల్ లాగిన్",
    loginSub: "కస్టమర్, ఏజెంట్ లేదా అడ్మిన్ పోర్టల్ కోసం పాత్రను ఎంచుకోండి",
    customerWelcome: "స్వాగతం",
    agentTitle: "కస్టమర్ లోన్ డ్యాష్‌బోర్డ్ & పత్రాల వాల్ట్",
    agentSub:
      "ఆన్‌లైన్ దరఖాస్తులను చూడండి, కస్టమర్ డేటా నమోదు చేయండి మరియు KYC & శాలరీ రసీదులు డౌన్‌లోడ్ చేయండి.",
    adminTitle: "రేట్లు, సోషల్ సింక్ & భద్రతా ఆడిట్",
    adminSub:
      "రుణ రేట్లను మార్చండి, ఇన్‌స్టాగ్రామ్/ఫేస్‌బుక్ సింక్ పరీక్షించండి మరియు ఆడిట్ లాగ్‌లను చూడండి.",
  },
};

export const TRANSLATIONS: Record<SupportedLang, TranslationDictionary> = {
  en: EN,
  hi: HI,
  mr: MR,
  gu: GU,
  ta: TA,
  te: TE,
};

interface LanguageContextValue {
  lang: SupportedLang;
  setLang: (lang: SupportedLang) => void;
  t: TranslationDictionary;
  ext: ExtendedTranslation;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);
const LANG_STORAGE_KEY = "tmdf_lang_v1";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<SupportedLang>("en");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY) as SupportedLang | null;
      if (saved && saved in TRANSLATIONS) {
        setLangState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // Ignore storage access issues
    }
  }, []);

  const setLang = useCallback((nextLang: SupportedLang) => {
    setLangState(nextLang);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, nextLang);
      document.documentElement.lang = nextLang;
    } catch {
      // Ignore storage errors
    }
  }, []);

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        t: TRANSLATIONS[lang],
        ext: EXTENDED_TRANSLATIONS[lang],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used inside <LanguageProvider>");
  }
  return ctx;
}
