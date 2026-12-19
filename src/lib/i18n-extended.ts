import type { ApplicationSource, ApplicationStatus, DocumentType } from "./types";

export interface ExtendedTranslation {
  statuses: Record<ApplicationStatus, string>;
  sources: Record<ApplicationSource, string>;
  docTypes: Record<DocumentType, string>;
  vault: {
    title: string;
    subtitle: string;
    autoFetchBtn: string;
    enterQueryFirst: string;
    noneFound: string;
    fetchedPrefix: string;
    fetchedSuffix: string;
    autoFetchedHeading: string;
    chooseFile: string;
    readyToSubmit: string;
    netSalary: string;
  };
  form: {
    section1Title: string;
    fullNameLabel: string;
    mobileLabel: string;
    emailLabel: string;
    ageLabel: string;
    cityLabel: string;
    employmentLabel: string;
    salariedOption: string;
    selfEmployedOption: string;
    businessOwnerOption: string;
    monthlyIncomeLabel: string;
    existingEmiLabel: string;
    section2Title: string;
    loanCategoryLabel: string;
    requestedAmountLabel: string;
    tenureLabel: string;
    panLabel: string;
    aadhaarLabel: string;
    validPanPrefix: string;
    uidaiVerifiedPrefix: string;
    section3Title: string;
    agentNotesLabel: string;
    agentNotesPlaceholder: string;
    consentPrefix: string;
    privacyLink: string;
    andWord: string;
    termsLink: string;
    submitOnlineBtn: string;
    submitAgentBtn: string;
    previewTitle: string;
    kycPrefix: string;
    smartEmiLabel: string;
    perMonth: string;
    maxLoanLabel: string;
    foirUsedLabel: string;
    panCheck: string;
    aadhaarCheck: string;
    salaryCheck: string;
    verifiedFormat: string;
    pending: string;
    attachedOrFetched: string;
    optionalBoost: string;
    submittedTagCustomer: string;
    submittedTagAgent: string;
    referenceId: string;
    trackCustomerBtn: string;
    viewAgentBtn: string;
    submitAnotherBtn: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Array<{ question: string; answer: string }>;
  };
  callback: {
    eyebrow: string;
    title: string;
    subtitle: string;
    nameLabel: string;
    mobileLabel: string;
    loanLabel: string;
    submitBtn: string;
    whatsappBtn: string;
    successTitle: string;
    successBody: string;
    anotherBtn: string;
  };
  portalUi: {
    workspaceLabel: string;
    portalsLabel: string;
    quickToolsLabel: string;
    publicWebsite: string;
    sidebarNote: string;
    customerAccountBadge: string;
    customerSignedOutDesc: string;
    openCustomerBtn: string;
    activeAppsStat: string;
    highestCapStat: string;
    vaultFilesStat: string;
    loanAppsHeading: string;
    panMaskedLabel: string;
    aadhaarMaskedLabel: string;
    maxApplicableLabel: string;
    assignedAgentLabel: string;
    savedVaultHeading: string;
    savedVaultSub: string;
    uploadSalaryBtn: string;
    downloadBtn: string;
    agentDeskBadge: string;
    customerLedgerNav: string;
    agentFillUpNav: string;
    callbackLeadsNav: string;
    exportCsvBtn: string;
    newAgentEntryBtn: string;
    backToLedgerBtn: string;
    totalCasesStat: string;
    onlineAppliesStat: string;
    agentEntriesStat: string;
    sanctionedVolStat: string;
    pipelineChartTitle: string;
    pipelineChartSub: string;
    verticalMixTitle: string;
    verticalMixSub: string;
    searchPlaceholder: string;
    allLoanTypes: string;
    allSources: string;
    allStatuses: string;
    colAppSource: string;
    colCustomerKyc: string;
    colLoanEmi: string;
    colIncomeCap: string;
    colStatus: string;
    colDossier: string;
    inspectBtn: string;
    downloadDossierBtn: string;
    updateStatusHeading: string;
    saveUpdateBtn: string;
    adminBadge: string;
    socialSyncNav: string;
    rateRulesNav: string;
    onboardingNav: string;
    auditNav: string;
    openAgentCrmBtn: string;
    restoreDemoBtn: string;
    signInBtnPrefix: string;
    portalSuffix: string;
    emailOrMobileLabel: string;
    passwordLabel: string;
    roleCustomer: string;
    roleAgent: string;
    roleAdmin: string;
  };
}

const EN_EXT: ExtendedTranslation = {
  statuses: {
    submitted: "Submitted",
    kyc_verified: "KYC Verified",
    under_review: "Under Review",
    sanctioned: "Sanctioned",
    disbursed: "Disbursed",
    rejected: "Declined",
  },
  sources: {
    online: "Online apply",
    agent_entry: "Agent entry",
  },
  docTypes: {
    pan_card: "PAN Card Copy",
    aadhaar_front: "Aadhaar Card (Front)",
    aadhaar_back: "Aadhaar Card (Back)",
    salary_receipt: "Salary Receipt / Payslip",
    bank_statement: "Bank Statement (6 Months)",
  },
  vault: {
    title: "KYC & Salary Receipt Vault",
    subtitle: "Upload PAN, Aadhaar, or salary slips, or fetch saved customer files",
    autoFetchBtn: "Auto-fetch vault",
    enterQueryFirst: "Enter mobile number or PAN first to fetch saved salary receipts",
    noneFound: "No saved documents found for this mobile or PAN. Upload files below.",
    fetchedPrefix: "Fetched",
    fetchedSuffix: "document(s) from customer vault",
    autoFetchedHeading: "Auto-fetched customer documents",
    chooseFile: "Choose file (.pdf, .jpg, .png)",
    readyToSubmit: "Ready to submit",
    netSalary: "Net salary",
  },
  form: {
    section1Title: "1. Applicant & income details",
    fullNameLabel: "Full name (as per PAN)*",
    mobileLabel: "10-digit mobile number*",
    emailLabel: "Email address*",
    ageLabel: "Age*",
    cityLabel: "City*",
    employmentLabel: "Employment profile*",
    salariedOption: "Salaried Employee",
    selfEmployedOption: "Self-Employed Professional",
    businessOwnerOption: "Business Owner / MSME",
    monthlyIncomeLabel: "Monthly income (₹)*",
    existingEmiLabel: "Existing EMIs (₹)",
    section2Title: "2. Loan selection & KYC verification",
    loanCategoryLabel: "Loan category*",
    requestedAmountLabel: "Requested amount (₹)*",
    tenureLabel: "Tenure (months)*",
    panLabel: "PAN card number*",
    aadhaarLabel: "12-digit Aadhaar number* (auto-masked)",
    validPanPrefix: "Valid PAN",
    uidaiVerifiedPrefix: "UIDAI checksum verified",
    section3Title: "3. Salary receipts & KYC documents",
    agentNotesLabel: "Agent verification notes",
    agentNotesPlaceholder: "Walk-in branch notes, employer verification remarks",
    consentPrefix:
      "I confirm the applicant consents to PAN, masked Aadhaar, and Salary Receipt verification per Time Matter Digital Finance Pvt. Ltd.",
    privacyLink: "Privacy Policy",
    andWord: "and",
    termsLink: "Terms",
    submitOnlineBtn: "Submit loan application",
    submitAgentBtn: "Save customer entry to Agent Dashboard",
    previewTitle: "Live underwriting preview",
    kycPrefix: "KYC",
    smartEmiLabel: "Smart EMI estimate",
    perMonth: "/mo",
    maxLoanLabel: "Maximum applicable loan",
    foirUsedLabel: "FOIR used",
    panCheck: "PAN check",
    aadhaarCheck: "Aadhaar checksum",
    salaryCheck: "Salary receipts",
    verifiedFormat: "Verified format",
    pending: "Pending",
    attachedOrFetched: "Attached / fetched",
    optionalBoost: "Optional boost",
    submittedTagCustomer: "Application submitted to credit desk",
    submittedTagAgent: "Agent entry saved to CRM",
    referenceId: "Reference ID",
    trackCustomerBtn: "Track in Customer Portal",
    viewAgentBtn: "View in Agent Dashboard",
    submitAnotherBtn: "Submit another application",
  },
  faq: {
    eyebrow: "Borrower guidelines",
    title: "Frequently asked questions",
    subtitle:
      "Clear answers on CIBIL impact, Aadhaar privacy, FOIR eligibility, and sanction timelines.",
    items: [
      {
        question: "Does checking my Smart EMI or eligibility affect my CIBIL score?",
        answer:
          "No. Checking eligibility in our Smart EMI & KYC calculator uses client-side FOIR math and format/checksum checks only. No hard credit bureau pull is triggered until formal underwriting consent.",
      },
      {
        question: "How is my Aadhaar number protected on this platform?",
        answer:
          "Your 12-digit Aadhaar is validated using the official UIDAI Verhoeff checksum algorithm and permanently masked as XXXX-XXXX-1234 across Customer, Agent, and Admin screens.",
      },
      {
        question: "What salary & KYC documents are needed across the 5 loan verticals?",
        answer:
          "PAN card and masked Aadhaar are standard across all verticals. Salaried applicants attach recent salary receipts (auto-fetched for repeat borrowers), while Business and Mortgage applicants provide bank statements or property title chains.",
      },
      {
        question: "How is maximum loan applicability calculated?",
        answer:
          "Applicability uses the product FOIR cap (50% to 60% of net monthly income minus existing monthly EMIs) combined with your KYC readiness score from PAN, Aadhaar, and salary proof.",
      },
      {
        question: "Can I get direct advisor assistance before uploading documents?",
        answer:
          "Yes. Use the Quick Callback form below or message our Mumbai Credit Desk on WhatsApp (+91 88985 76593) to speak with an advisor first.",
      },
    ],
  },
  callback: {
    eyebrow: "Quick advisor assistance",
    title: "Request a callback",
    subtitle:
      "Prefer guidance before uploading PAN or salary documents? Share your name and mobile number.",
    nameLabel: "Your name*",
    mobileLabel: "10-digit mobile number*",
    loanLabel: "Interested loan type",
    submitBtn: "Request callback",
    whatsappBtn: "Chat on WhatsApp",
    successTitle: "Callback request received",
    successBody:
      "Our Mumbai Credit Desk has logged your request and synced it to the Agent CRM.",
    anotherBtn: "Submit another request",
  },
  portalUi: {
    workspaceLabel: "Workspace",
    portalsLabel: "Portals",
    quickToolsLabel: "Quick tools",
    publicWebsite: "Public website",
    sidebarNote: "PAN & masked Aadhaar validation active across all desks.",
    customerAccountBadge: "Customer account",
    customerSignedOutDesc:
      "Sign in to track loan progress, KYC readiness, and your saved salary receipt vault.",
    openCustomerBtn: "Open Customer Portal",
    activeAppsStat: "Active applications",
    highestCapStat: "Highest KYC eligible limit",
    vaultFilesStat: "Vault salary & KYC files",
    loanAppsHeading: "Loan applications",
    panMaskedLabel: "PAN (masked)",
    aadhaarMaskedLabel: "Aadhaar (masked)",
    maxApplicableLabel: "Max applicable",
    assignedAgentLabel: "Assigned agent",
    savedVaultHeading: "Saved salary receipts & KYC vault",
    savedVaultSub:
      "Saved payslips are auto-fetched on future applications and accessible to your credit advisor.",
    uploadSalaryBtn: "Upload salary receipt",
    downloadBtn: "Download",
    agentDeskBadge: "Employee / Agent origination desk",
    customerLedgerNav: "Customer ledger",
    agentFillUpNav: "Agent fill-up form",
    callbackLeadsNav: "Callback leads",
    exportCsvBtn: "Export CSV",
    newAgentEntryBtn: "New agent entry",
    backToLedgerBtn: "Back to customer ledger",
    totalCasesStat: "Total customer cases",
    onlineAppliesStat: "Online customer applies",
    agentEntriesStat: "Agent fill-up entries",
    sanctionedVolStat: "Sanctioned & disbursed",
    pipelineChartTitle: "Loan pipeline volume by vertical",
    pipelineChartSub: "Requested credit volume in ₹ Lakhs across verticals",
    verticalMixTitle: "Vertical mix",
    verticalMixSub: "Share of requested portfolio",
    searchPlaceholder: "Search applicant, phone, ID, PAN, or city",
    allLoanTypes: "All loan types",
    allSources: "All sources",
    allStatuses: "All statuses",
    colAppSource: "Application & source",
    colCustomerKyc: "Customer & KYC",
    colLoanEmi: "Loan & Smart EMI",
    colIncomeCap: "Income & eligibility",
    colStatus: "Status",
    colDossier: "Dossier & docs",
    inspectBtn: "Inspect",
    downloadDossierBtn: "Download full dossier",
    updateStatusHeading: "Update status & verification notes",
    saveUpdateBtn: "Save update",
    adminBadge: "Admin control plane",
    socialSyncNav: "Social feed sync",
    rateRulesNav: "Rate & FOIR rules",
    onboardingNav: "Onboarding queue",
    auditNav: "System audit trail",
    openAgentCrmBtn: "Open Agent CRM",
    restoreDemoBtn: "Restore default data",
    signInBtnPrefix: "Sign in to",
    portalSuffix: "Portal",
    emailOrMobileLabel: "Email or registered mobile",
    passwordLabel: "Password",
    roleCustomer: "Customer",
    roleAgent: "Agent Desk",
    roleAdmin: "Admin",
  },
};

const HI_EXT: ExtendedTranslation = {
  statuses: {
    submitted: "सबमिट किया गया",
    kyc_verified: "KYC सत्यापित",
    under_review: "समीक्षाधीन",
    sanctioned: "स्वीकृत",
    disbursed: "वितरित",
    rejected: "अस्वीकृत",
  },
  sources: {
    online: "ऑनलाइन आवेदन",
    agent_entry: "एजेंट एंट्री",
  },
  docTypes: {
    pan_card: "पैन कार्ड कॉपी",
    aadhaar_front: "आधार कार्ड (आगे)",
    aadhaar_back: "आधार कार्ड (पीछे)",
    salary_receipt: "सैलरी रसीद / पेस्लिप",
    bank_statement: "बैंक स्टेटमेंट (6 माह)",
  },
  vault: {
    title: "केवाईसी और सैलरी रसीद वॉल्ट",
    subtitle: "पैन, आधार या सैलरी रसीद अपलोड करें या पुरानी रसीद ऑटो-फ़ेच करें",
    autoFetchBtn: "वॉल्ट से ऑटो-फ़ेच करें",
    enterQueryFirst: "पुरानी सैलरी रसीद खोजने के लिए पहले मोबाइल नंबर या पैन दर्ज करें",
    noneFound: "इस मोबाइल या पैन के लिए कोई दस्तावेज़ नहीं मिला। नीचे फाइल अपलोड करें।",
    fetchedPrefix: "प्राप्त:",
    fetchedSuffix: "दस्तावेज़ ग्राहक वॉल्ट से लोड हुए",
    autoFetchedHeading: "ऑटो-फ़ेच किए गए ग्राहक दस्तावेज़",
    chooseFile: "फाइल चुनें (.pdf, .jpg, .png)",
    readyToSubmit: "सबमिट के लिए तैयार",
    netSalary: "शुद्ध वेतन",
  },
  form: {
    section1Title: "1. आवेदक और आय का विवरण",
    fullNameLabel: "पूरा नाम (पैन के अनुसार)*",
    mobileLabel: "10-अंकों का मोबाइल नंबर*",
    emailLabel: "ईमेल पता*",
    ageLabel: "आयु*",
    cityLabel: "शहर*",
    employmentLabel: "रोज़गार श्रेणी*",
    salariedOption: "वेतनभोगी कर्मचारी",
    selfEmployedOption: "स्व-रोज़गार पेशेवर",
    businessOwnerOption: "व्यवसायी / MSME",
    monthlyIncomeLabel: "मासिक आय (₹)*",
    existingEmiLabel: "मौजूदा ईएमआई (₹)",
    section2Title: "2. लोन चयन और अनिवार्य केवाईसी",
    loanCategoryLabel: "लोन श्रेणी*",
    requestedAmountLabel: "आवश्यक लोन राशि (₹)*",
    tenureLabel: "अवधि (महीने)*",
    panLabel: "पैन कार्ड नंबर*",
    aadhaarLabel: "12-अंक आधार नंबर* (ऑटो-मास्क्ड)",
    validPanPrefix: "वैध पैन",
    uidaiVerifiedPrefix: "UIDAI चेकसम सत्यापित",
    section3Title: "3. सैलरी रसीद और केवाईसी दस्तावेज़",
    agentNotesLabel: "एजेंट सत्यापन नोट्स",
    agentNotesPlaceholder: "शाखा विज़िट या नियोक्ता सत्यापन टिप्पणी",
    consentPrefix:
      "मैं पुष्टि करता/करती हूं कि आवेदक टाइम मैटर डिजिटल फाइनेंस प्रा. लि. की नीति के तहत पैन, मास्क्ड आधार और सैलरी रसीद सत्यापन की सहमति देता है,",
    privacyLink: "गोपनीयता नीति",
    andWord: "और",
    termsLink: "नियम व शर्तें",
    submitOnlineBtn: "लोन आवेदन सबमिट करें",
    submitAgentBtn: "एजेंट डैशबोर्ड में सहेजें",
    previewTitle: "लाइव पात्रता पूर्वावलोकन",
    kycPrefix: "केवाईसी",
    smartEmiLabel: "स्मार्ट ईएमआई अनुमान",
    perMonth: "/माह",
    maxLoanLabel: "अधिकतम पात्र लोन",
    foirUsedLabel: "FOIR अनुपात",
    panCheck: "पैन जांच",
    aadhaarCheck: "आधार चेकसम",
    salaryCheck: "सैलरी रसीद",
    verifiedFormat: "सत्यापित प्रारूप",
    pending: "लंबित",
    attachedOrFetched: "संलग्न / प्राप्त",
    optionalBoost: "वैकल्पिक बढ़त",
    submittedTagCustomer: "आवेदन क्रेडिट डेस्क को सबमिट हुआ",
    submittedTagAgent: "एजेंट एंट्री CRM में सहेजी गई",
    referenceId: "संदर्भ आईडी",
    trackCustomerBtn: "ग्राहक पोर्टल में ट्रैक करें",
    viewAgentBtn: "एजेंट डैशबोर्ड में देखें",
    submitAnotherBtn: "एक और आवेदन करें",
  },
  faq: {
    eyebrow: "आवेदक दिशानिर्देश",
    title: "अक्सर पूछे जाने वाले प्रश्न",
    subtitle: "सिबिल प्रभाव, आधार सुरक्षा, FOIR पात्रता और लोन स्वीकृति से जुड़े मुख्य उत्तर।",
    items: [
      {
        question: "क्या स्मार्ट ईएमआई या पात्रता जांचने से मेरा CIBIL स्कोर कम होता है?",
        answer:
          "नहीं। स्मार्ट ईएमआई और केवाईसी कैलकुलेटर केवल आय/FOIR गणित और पैन-आधार प्रारूप जांच करता है। औपचारिक सहमति के बिना कोई ब्यूरो हार्ड इन्क्वायरी नहीं होती।",
      },
      {
        question: "इस प्लेटफॉर्म पर मेरा आधार नंबर कैसे सुरक्षित रहता है?",
        answer:
          "12-अंक का आधार UIDAI Verhoeff चेकसम से जांचा जाता है और ग्राहक, एजेंट व एडमिन सभी स्क्रीन पर XXXX-XXXX-1234 के रूप में मास्क्ड दिखता है।",
      },
      {
        question: "पांचों लोन श्रेणियों के लिए कौन से मुख्य दस्तावेज़ लगते हैं?",
        answer:
          "सभी लोन के लिए पैन और मास्क्ड आधार आवश्यक हैं। वेतनभोगी आवेदक सैलरी रसीद लगाते हैं (दोबारा आवेदन पर ऑटो-फ़ेच होती है), जबकि बिज़नेस व मॉर्गेज में बैंक स्टेटमेंट/प्रॉपर्टी दस्तावेज़ लगते हैं।",
      },
      {
        question: "अधिकतम लोन पात्रता कैसे तय होती है?",
        answer:
          "यह लोन उत्पाद की FOIR सीमा (शुद्ध मासिक आय का 50%–60% घटाव मौजूदा ईएमआई) और पैन, आधार व सैलरी रसीद की KYC पूर्णता पर निर्भर करती है।",
      },
      {
        question: "क्या दस्तावेज़ अपलोड करने से पहले मैं सलाहकार से बात कर सकता हूं?",
        answer:
          "जी हां। नीचे दिए गए कॉलबैक फ़ॉर्म में अपना नंबर भेजें या व्हाट्सएप (+91 88985 76593) पर मुंबई क्रेडिट डेस्क से सीधे जुड़ें।",
      },
    ],
  },
  callback: {
    eyebrow: "त्वरित सलाहकार सहायता",
    title: "कॉल बैक का अनुरोध करें",
    subtitle: "पैन या सैलरी रसीद अपलोड करने से पहले गाइडेंस चाहिए? अपना नाम और मोबाइल नंबर दें।",
    nameLabel: "आपका नाम*",
    mobileLabel: "10-अंकों का मोबाइल नंबर*",
    loanLabel: "लोन का प्रकार",
    submitBtn: "कॉलबैक अनुरोध भेजें",
    whatsappBtn: "व्हाट्सएप पर चैट करें",
    successTitle: "कॉलबैक अनुरोध प्राप्त हुआ",
    successBody: "हमारी मुंबई क्रेडिट डेस्क ने आपका अनुरोध एजेंट CRM में दर्ज कर लिया है।",
    anotherBtn: "नया अनुरोध भेजें",
  },
  portalUi: {
    workspaceLabel: "कार्यक्षेत्र",
    portalsLabel: "पोर्टल्स",
    quickToolsLabel: "त्वरित उपकरण",
    publicWebsite: "मुख्य वेबसाइट",
    sidebarNote: "सभी डेस्क पर पैन व मास्क्ड आधार सत्यापन सक्रिय है।",
    customerAccountBadge: "ग्राहक खाता",
    customerSignedOutDesc:
      "अपने लोन आवेदन की स्थिति, KYC स्कोर और सैलरी रसीद वॉल्ट देखने के लिए लॉगिन करें।",
    openCustomerBtn: "ग्राहक पोर्टल खोलें",
    activeAppsStat: "सक्रिय आवेदन",
    highestCapStat: "अधिकतम KYC पात्र सीमा",
    vaultFilesStat: "वॉल्ट सैलरी व KYC फाइलें",
    loanAppsHeading: "आपके लोन आवेदन",
    panMaskedLabel: "पैन (मास्क्ड)",
    aadhaarMaskedLabel: "आधार (मास्क्ड)",
    maxApplicableLabel: "अधिकतम पात्र राशि",
    assignedAgentLabel: "नियुक्त एजेंट",
    savedVaultHeading: "सहेजी गई सैलरी रसीदें व केवाईसी वॉल्ट",
    savedVaultSub:
      "सहेजी गई पेस्लिप भविष्य के आवेदनों में स्वतः जुड़ती हैं और एजेंट द्वारा देखी जा सकती हैं।",
    uploadSalaryBtn: "नई सैलरी रसीद अपलोड करें",
    downloadBtn: "डाउनलोड",
    agentDeskBadge: "कर्मचारी / एजेंट डेस्क",
    customerLedgerNav: "ग्राहक सूची",
    agentFillUpNav: "एजेंट एंट्री फ़ॉर्म",
    callbackLeadsNav: "कॉलबैक लीड्स",
    exportCsvBtn: "CSV एक्सपोर्ट",
    newAgentEntryBtn: "नई एजेंट एंट्री",
    backToLedgerBtn: "ग्राहक सूची पर लौटें",
    totalCasesStat: "कुल ग्राहक केस",
    onlineAppliesStat: "ऑनलाइन ग्राहक आवेदन",
    agentEntriesStat: "एजेंट एंट्री केस",
    sanctionedVolStat: "स्वीकृत / वितरित राशि",
    pipelineChartTitle: "लोन श्रेणी के अनुसार पाइपलाइन",
    pipelineChartSub: "प्रमुख श्रेणियों में कुल मांग (₹ लाख में)",
    verticalMixTitle: "लोन श्रेणी अनुपात",
    verticalMixSub: "कुल पोर्टफोलियो हिस्सेदारी",
    searchPlaceholder: "नाम, मोबाइल, आईडी, पैन या शहर खोजें",
    allLoanTypes: "सभी लोन प्रकार",
    allSources: "सभी स्रोत",
    allStatuses: "सभी स्थितियां",
    colAppSource: "आवेदन व स्रोत",
    colCustomerKyc: "ग्राहक व केवाईसी",
    colLoanEmi: "लोन व स्मार्ट ईएमआई",
    colIncomeCap: "आय व पात्रता",
    colStatus: "स्थिति",
    colDossier: "दस्तावेज़ व जांच",
    inspectBtn: "देखें",
    downloadDossierBtn: "पूरा डॉसियर डाउनलोड करें",
    updateStatusHeading: "स्थिति और सत्यापन नोट्स अपडेट करें",
    saveUpdateBtn: "अपडेट सहेजें",
    adminBadge: "एडमिन कंट्रोल पैनल",
    socialSyncNav: "सोशल फ़ीड सिंक",
    rateRulesNav: "ब्याज व FOIR नियम",
    onboardingNav: "भर्ती आवेदन",
    auditNav: "सिस्टम ऑडिट लॉग",
    openAgentCrmBtn: "एजेंट CRM खोलें",
    restoreDemoBtn: "डिफ़ॉल्ट डेटा रीसेट",
    signInBtnPrefix: "साइन इन करें:",
    portalSuffix: "पोर्टल",
    emailOrMobileLabel: "ईमेल या पंजीकृत मोबाइल",
    passwordLabel: "पासवर्ड",
    roleCustomer: "ग्राहक",
    roleAgent: "एजेंट डेस्क",
    roleAdmin: "एडमिन",
  },
};

const MR_EXT: ExtendedTranslation = {
  ...EN_EXT,
  statuses: {
    submitted: "सबमिट केले",
    kyc_verified: "KYC पडताळलेले",
    under_review: "तपासणी सुरू",
    sanctioned: "मंजूर",
    disbursed: "वितरित",
    rejected: "नाकारलेले",
  },
  sources: { online: "ऑनलाइन अर्ज", agent_entry: "एजंट नोंद" },
  docTypes: {
    pan_card: "पॅन कार्ड प्रत",
    aadhaar_front: "आधार कार्ड (पुढील)",
    aadhaar_back: "आधार कार्ड (मागील)",
    salary_receipt: "सॅलरी पावती / पेस्लिप",
    bank_statement: "बँक स्टेटमेंट (6 महिने)",
  },
  vault: {
    ...EN_EXT.vault,
    title: "केवायसी आणि सॅलरी पावती व्हॉल्ट",
    subtitle: "पॅन, आधार किंवा सॅलरी स्लिप अपलोड करा किंवा जतन पावती ऑटो-फेच करा",
    autoFetchBtn: "व्हॉल्टमधून ऑटो-फेच करा",
    enterQueryFirst: "जतन केलेल्या पावत्या शोधण्यासाठी आधी मोबाईल नंबर किंवा पॅन भरा",
    noneFound: "या मोबाईल किंवा पॅनसाठी कोणतेही दस्तऐवज आढळले नाहीत.",
    fetchedPrefix: "प्राप्त:",
    fetchedSuffix: "दस्तऐवज ग्राहक व्हॉल्टमधून लोड झाले",
    autoFetchedHeading: "ऑटो-फेच केलेले दस्तऐवज",
    chooseFile: "फाइल निवडा (.pdf, .jpg, .png)",
    readyToSubmit: "सबमिट करण्यासाठी तयार",
    netSalary: "निव्वळ पगार",
  },
  form: {
    ...EN_EXT.form,
    section1Title: "1. अर्जदार आणि उत्पन्नाचा तपशील",
    fullNameLabel: "पूर्ण नाव (पॅननुसार)*",
    mobileLabel: "10-अंकी मोबाईल क्रमांक*",
    emailLabel: "ईमेल पत्ता*",
    ageLabel: "वय*",
    cityLabel: "शहर*",
    employmentLabel: "नोकरी / व्यवसाय प्रकार*",
    salariedOption: "पगारदार कर्मचारी",
    selfEmployedOption: "स्वयंरोजगार व्यावसायिक",
    businessOwnerOption: "व्यापारी / MSME",
    monthlyIncomeLabel: "मासिक उत्पन्न (₹)*",
    existingEmiLabel: "सध्याचा ईएमआय (₹)",
    section2Title: "2. कर्ज निवड आणि केवायसी पडताळणी",
    loanCategoryLabel: "कर्जाचा प्रकार*",
    requestedAmountLabel: "आवश्यक रक्कम (₹)*",
    tenureLabel: "कालावधी (महिने)*",
    panLabel: "पॅन कार्ड क्रमांक*",
    aadhaarLabel: "12-अंकी आधार क्रमांक* (ऑटो-मास्क्ड)",
    validPanPrefix: "वैध पॅन",
    uidaiVerifiedPrefix: "UIDAI चेकसम पडताळलेले",
    section3Title: "3. सॅलरी पावती आणि केवायसी कागदपत्रे",
    agentNotesLabel: "एजंट पडताळणी नोंदी",
    consentPrefix:
      "अर्जदार टाइम मॅटर डिजिटल फायनान्स प्रा. लि. च्या नियमानुसार पॅन, मास्क्ड आधार आणि सॅलरी पावती पडताळणीस संमती देतो,",
    privacyLink: "गोपनीयता धोरण",
    andWord: "आणि",
    termsLink: "अटी व शर्ती",
    submitOnlineBtn: "कर्ज अर्ज सबमिट करा",
    submitAgentBtn: "एजंट डॅशबोर्डमध्ये जतन करा",
    previewTitle: "थेट पात्रता पूर्वावलोकन",
    kycPrefix: "केवायसी",
    smartEmiLabel: "स्मार्ट ईएमआय अंदाज",
    perMonth: "/महिना",
    maxLoanLabel: "कमाल पात्र कर्ज",
    foirUsedLabel: "FOIR प्रमाण",
    panCheck: "पॅन तपासणी",
    aadhaarCheck: "आधार चेकसम",
    salaryCheck: "सॅलरी पावती",
    verifiedFormat: "पडताळलेले स्वरूप",
    pending: "प्रलंबित",
    attachedOrFetched: "संलग्न / प्राप्त",
    optionalBoost: "ऐच्छिक वाढ",
    submittedTagCustomer: "अर्ज क्रेडिट डेस्ककडे पाठवला",
    submittedTagAgent: "एजंट नोंद CRM मध्ये जतन झाली",
    referenceId: "संदर्भ क्रमांक",
    trackCustomerBtn: "ग्राहक पोर्टलवर पहा",
    viewAgentBtn: "एजंट डॅशबोर्डवर पहा",
    submitAnotherBtn: "नवीन अर्ज करा",
  },
  faq: {
    eyebrow: "अर्जदार मार्गदर्शक",
    title: "वारंवार विचारले जाणारे प्रश्न",
    subtitle: "CIBIL प्रभाव, आधार सुरक्षा आणि कर्ज मंजुरी प्रक्रियेची स्पष्ट माहिती.",
    items: [
      {
        question: "स्मार्ट ईएमआई किंवा पात्रता तपासल्याने माझा CIBIL स्कोर कमी होतो का?",
        answer:
          "नाही. आमच्या स्मार्ट ईएमआय आणि केवायसी कॅल्क्युलेटरमध्ये फक्त FOIR आणि पॅन-आधार स्वरूप तपासले जाते; अधिकृत मंजुरीशिवाय CIBIL हार्ड इन्क्वायरी केली जात नाही.",
      },
      {
        question: "या प्लॅटफॉर्मवर माझा आधार क्रमांक कसा सुरक्षित राहतो?",
        answer:
          "12-अंकी आधार UIDAI Verhoeff चेकसमने तपासला जातो आणि ग्राहक, एजंट व अॅडमिन स्क्रीनवर कायम XXXX-XXXX-1234 असा मास्क्ड दिसतो.",
      },
      {
        question: "पाचही कर्ज प्रकारांसाठी कोणती कागदपत्रे आवश्यक आहेत?",
        answer:
          "पॅन कार्ड आणि मास्क्ड आधार सर्व कर्जासाठी आवश्यक आहेत. पगारदार अर्जदार सॅलरी पावती जोडतात तर बिझनेस/मॉर्गेजसाठी बँक स्टेटमेंट व मालमत्ता कागदपत्रे लागतात.",
      },
      {
        question: "कमाल कर्ज पात्रता कशी मोजली जाते?",
        answer:
          "तुमच्या निव्वळ मासिक उत्पन्नाच्या FOIR मर्यादेतून (50%–60%) सध्याचे ईएमआय वजा करून आणि पॅन, आधार व सॅलरी पावतीची KYC गुणसंख्या धरून मर्यादा ठरते.",
      },
      {
        question: "कागदपत्रे अपलोड करण्यापूर्वी सल्लागाराशी बोलता येईल का?",
        answer:
          "होय. खालील कॉलबॅक फॉर्ममध्ये नंबर द्या किंवा व्हॉट्सअॅप (+91 88985 76593) वर मुंबई क्रेडिट डेस्कशी थेट संपर्क साधा.",
      },
    ],
  },
  callback: {
    ...EN_EXT.callback,
    eyebrow: "त्वरित सल्लागार मदत",
    title: "कॉल बॅक विनंती करा",
    subtitle: "कागदपत्रे अपलोड करण्यापूर्वी सल्ला हवा असल्यास तुमचे नाव आणि मोबाईल क्रमांक द्या.",
    nameLabel: "तुमचे नाव*",
    mobileLabel: "10-अंकी मोबाईल क्रमांक*",
    loanLabel: "कर्जाचा प्रकार",
    submitBtn: "कॉल बॅक विनंती पाठवा",
    whatsappBtn: "व्हॉट्सअॅपवर बोला",
    successTitle: "कॉल बॅक विनंती प्राप्त झाली",
    successBody: "आमच्या मुंबई क्रेडिट डेस्कने तुमची विनंती एजंट CRM मध्ये नोंदवली आहे.",
    anotherBtn: "नवीन विनंती पाठवा",
  },
  portalUi: {
    ...EN_EXT.portalUi,
    workspaceLabel: "कार्यक्षेत्र",
    portalsLabel: "पोर्टल्स",
    quickToolsLabel: "त्वरित साधने",
    publicWebsite: "मुख्य वेबसाइट",
    customerLedgerNav: "ग्राहक यादी",
    agentFillUpNav: "एजंट नोंदणी फॉर्म",
    callbackLeadsNav: "कॉल बॅक लीड्स",
    exportCsvBtn: "CSV डाउनलोड",
    newAgentEntryBtn: "नवीन एजंट नोंद",
    backToLedgerBtn: "ग्राहक यादीवर जा",
    totalCasesStat: "एकूण प्रकरणे",
    onlineAppliesStat: "ऑनलाइन अर्ज",
    agentEntriesStat: "एजंट नोंदी",
    sanctionedVolStat: "मंजूर व वितरित",
    uploadSalaryBtn: "नवीन सॅलरी पावती अपलोड करा",
    downloadBtn: "डाउनलोड",
    downloadDossierBtn: "संपूर्ण डॉसियर डाउनलोड करा",
    saveUpdateBtn: "बदल जतन करा",
  },
};

const GU_EXT: ExtendedTranslation = {
  ...EN_EXT,
  statuses: {
    submitted: "સબમિટ થયેલ",
    kyc_verified: "KYC ચકાસાયેલ",
    under_review: "સમીક્ષા હેઠળ",
    sanctioned: "મંજૂર",
    disbursed: "વિતરિત",
    rejected: "નામંજૂર",
  },
  sources: { online: "ઓનલાઇન અરજી", agent_entry: "એજન્ટ એન્ટ્રી" },
  docTypes: {
    pan_card: "PAN કાર્ડ નકલ",
    aadhaar_front: "આધાર કાર્ડ (આગળ)",
    aadhaar_back: "આધાર કાર્ડ (પાછળ)",
    salary_receipt: "સેલેરી રસીદ / પેસ્લિપ",
    bank_statement: "બેંક સ્ટેટમેન્ટ (6 મહિના)",
  },
  vault: {
    ...EN_EXT.vault,
    title: "KYC અને સેલેરી રસીદ વોલ્ટ",
    subtitle: "PAN, આધાર અથવા સેલેરી સ્લિપ અપલોડ કરો અથવા જૂની રસીદ ઓટો-ફેચ કરો",
    autoFetchBtn: "વોલ્ટમાંથી ઓટો-ફેચ કરો",
    enterQueryFirst: "સેવ કરેલી રસીદ શોધવા પહેલા મોબાઇલ નંબર અથવા PAN દાખલ કરો",
    noneFound: "આ મોબાઇલ કે PAN માટે કોઈ દસ્તાવેજ મળ્યા નથી.",
    fetchedPrefix: "મળ્યા:",
    fetchedSuffix: "દસ્તાવેજો ગ્રાહક વોલ્ટમાંથી લોડ થયા",
    autoFetchedHeading: "ઓટો-ફેચ થયેલા દસ્તાવેજો",
    chooseFile: "ફાઇલ પસંદ કરો (.pdf, .jpg, .png)",
    readyToSubmit: "સબમિટ કરવા તૈયાર",
    netSalary: "નેટ પગાર",
  },
  form: {
    ...EN_EXT.form,
    section1Title: "1. અરજદાર અને આવકની વિગતો",
    fullNameLabel: "પૂરું નામ (PAN મુજબ)*",
    mobileLabel: "10-અંકનો મોબાઇલ નંબર*",
    emailLabel: "ઈમેલ સરનામું*",
    ageLabel: "ઉંમર*",
    cityLabel: "શહેર*",
    employmentLabel: "રોજગાર પ્રકાર*",
    salariedOption: "પગારદાર કર્મચારી",
    selfEmployedOption: "સ્વ-રોજગાર વ્યાવસાયિક",
    businessOwnerOption: "વ્યવસાયી / MSME",
    monthlyIncomeLabel: "માસિક આવક (₹)*",
    existingEmiLabel: "ચાલુ EMI (₹)",
    section2Title: "2. લોન પસંદગી અને KYC ચકાસણી",
    loanCategoryLabel: "લોન પ્રકાર*",
    requestedAmountLabel: "જરૂરી લોન રકમ (₹)*",
    tenureLabel: "સમયગાળો (મહિના)*",
    panLabel: "PAN કાર્ડ નંબર*",
    aadhaarLabel: "12-અંક આધાર નંબર* (ઓટો-માસ્ક્ડ)",
    section3Title: "3. સેલેરી રસીદ અને KYC દસ્તાવેજો",
    submitOnlineBtn: "લોન અરજી સબમિટ કરો",
    submitAgentBtn: "એજન્ટ ડેશબોર્ડમાં સેવ કરો",
    previewTitle: "લાઇવ પાત્રતા પૂર્વાવલોકન",
    smartEmiLabel: "સ્માર્ટ EMI અંદાજ",
    perMonth: "/માસ",
    maxLoanLabel: "મહત્તમ પાત્ર લોન",
    trackCustomerBtn: "ગ્રાહક પોર્ટલમાં ટ્રેક કરો",
    viewAgentBtn: "એજન્ટ ડેશબોર્ડમાં જુઓ",
    submitAnotherBtn: "નવી અરજી કરો",
  },
  faq: {
    eyebrow: "ગ્રાહક માર્ગદર્શિકા",
    title: "વારંવાર પૂછાતા પ્રશ્નો",
    subtitle: "CIBIL અસર, આધાર સુરક્ષા અને લોન મંજૂરી અંગે સ્પષ્ટ માહિતી.",
    items: [
      {
        question: "શું સ્માર્ટ EMI કે પાત્રતા તપાસવાથી મારો CIBIL સ્કોર ઘટે છે?",
        answer:
          "ના. અમારું કેલ્ક્યુલેટર માત્ર તમારી આવક (FOIR) અને PAN-આધાર ફોર્મેટ તપાસે છે; ઔપચારિક સંમતિ વિના કોઈ બ્યુરો હાર્ડ ચેક થતો નથી.",
      },
      {
        question: "મારો આધાર નંબર અહીં કેવી રીતે સુરક્ષિત રહે છે?",
        answer:
          "આધાર નંબર UIDAI Verhoeff ચેકસમ દ્વારા ચકાસાય છે અને દરેક સ્ક્રીન પર XXXX-XXXX-1234 સ્વરૂપે માસ્ક્ડ રાખવામાં આવે છે.",
      },
      {
        question: "પાંચેય લોન માટે કયા મુખ્ય દસ્તાવેજો જરૂરી છે?",
        answer:
          "PAN અને માસ્ક્ડ આધાર ફરજિયાત છે. પગારદાર માટે સેલેરી રસીદ (જૂના ગ્રાહકો માટે ઓટો-ફેચ) અને બિઝનેસ/મોર્ગેજ માટે બેંક સ્ટેટમેન્ટ કે પ્રોપર્ટી દસ્તાવેજ જરૂરી છે.",
      },
      {
        question: "મહત્તમ લોન મર્યાદા કેવી રીતે ગણાય છે?",
        answer:
          "માસિક આવકના FOIR નિયમ (50%–60%) અને PAN, આધાર તથા આવકના પુરાવાઓ પરથી પાત્ર રકમ ગણાય છે.",
      },
      {
        question: "દસ્તાવેજ અપલોડ કર્યા પહેલાં સલાહકાર સાથે વાત કરી શકાય?",
        answer:
          "હા. નીચે કોલ બેક ફોર્મ ભરો અથવા WhatsApp (+91 88985 76593) પર મુંબઈ ક્રેડિટ ડેસ્કનો સીધો સંપર્ક કરો.",
      },
    ],
  },
  callback: {
    ...EN_EXT.callback,
    eyebrow: "ઝડપી સલાહકાર મદદ",
    title: "કોલ બેક વિનંતી કરો",
    subtitle: "દસ્તાવેજો અપલોડ કરતા પહેલાં માર્ગદર્શન માટે તમારું નામ અને મોબાઇલ નંબર આપો.",
    nameLabel: "તમારું નામ*",
    mobileLabel: "10-અંકનો મોબાઇલ નંબર*",
    loanLabel: "લોનનો પ્રકાર",
    submitBtn: "કોલ બેક વિનંતી મોકલો",
    whatsappBtn: "વોટ્સએપ પર ચેટ કરો",
    successTitle: "કોલ બેક વિનંતી મળી છે",
    successBody: "અમારા મુંબઈ ક્રેડિટ ડેસ્કે તમારી વિનંતી એજન્ટ CRM માં નોંધી છે.",
    anotherBtn: "નવી વિનંતી મોકલો",
  },
  portalUi: {
    ...EN_EXT.portalUi,
    customerLedgerNav: "ગ્રાહક યાદી",
    agentFillUpNav: "એજન્ટ એન્ટ્રી ફોર્મ",
    callbackLeadsNav: "કોલ બેક લીડ્સ",
    exportCsvBtn: "CSV નિકાસ",
    downloadBtn: "ડાઉનલોડ",
    downloadDossierBtn: "સંપૂર્ણ ડોઝિયર ડાઉનલોડ કરો",
  },
};

const TA_EXT: ExtendedTranslation = {
  ...EN_EXT,
  statuses: {
    submitted: "சமர்ப்பிக்கப்பட்டது",
    kyc_verified: "KYC சரிபார்க்கப்பட்டது",
    under_review: "பரிசீலனையில்",
    sanctioned: "அனுமதிக்கப்பட்டது",
    disbursed: "வழங்கப்பட்டது",
    rejected: "நிராகரிக்கப்பட்டது",
  },
  sources: { online: "ஆன்லைன் விண்ணப்பம்", agent_entry: "முகவர் பதிவு" },
  docTypes: {
    pan_card: "PAN கார்டு நகல்",
    aadhaar_front: "ஆதார் (முன்பக்கம்)",
    aadhaar_back: "ஆதார் (பின்பக்கம்)",
    salary_receipt: "சம்பள ரசீது",
    bank_statement: "வங்கி அறிக்கை (6 மாதம்)",
  },
  vault: {
    ...EN_EXT.vault,
    title: "KYC & சம்பள ரசீது வால்ட்",
    autoFetchBtn: "வால்ட்டில் இருந்து பெறுக",
    chooseFile: "கோப்பைத் தேர்வுசெய்க (.pdf, .jpg, .png)",
    readyToSubmit: "சமர்ப்பிக்கத் தயார்",
  },
  form: {
    ...EN_EXT.form,
    section1Title: "1. விண்ணப்பதாரர் & வருமான விவரம்",
    fullNameLabel: "முழு பெயர் (PAN படி)*",
    mobileLabel: "10 இலக்க மொபைல் எண்*",
    emailLabel: "மின்னஞ்சல் முகவரி*",
    monthlyIncomeLabel: "மாத வருமானம் (₹)*",
    section2Title: "2. கடன் தேர்வு & KYC சரிபார்ப்பு",
    submitOnlineBtn: "கடன் விண்ணப்பத்தை சமர்ப்பிக்கவும்",
    submitAgentBtn: "முகவர் டாஷ்போர்டில் சேமிக்கவும்",
    previewTitle: "நேரடி தகுதி முன்னோட்டம்",
  },
  faq: {
    eyebrow: "விண்ணப்பதாரர் வழிகாட்டி",
    title: "அடிக்கடி கேட்கப்படும் கேள்விகள்",
    subtitle: "CIBIL தாக்கம், ஆதார் பாதுகாப்பு மற்றும் கடன் ஒப்புதல் குறித்த தெளிவான பதில்கள்.",
    items: [
      {
        question: "Smart EMI அல்லது தகுதி சரிபார்ப்பால் என் CIBIL மதிப்பெண் குறையுமா?",
        answer:
          "இல்லை. எங்கள் கால்குலேட்டர் உங்கள் வருமானம் (FOIR) மற்றும் PAN/ஆதார் வடிவத்தை மட்டுமே சரிபார்க்கிறது; ஒப்புதல் இன்றி எந்த கிரெடிட் பீரோ சோதனையும் நடைபெறாது.",
      },
      {
        question: "என் ஆதார் எண் எவ்வாறு பாதுகாக்கப்படுகிறது?",
        answer:
          "உங்கள் 12 இலக்க ஆதார் UIDAI Verhoeff செக்சம் மூலம் சரிபார்க்கப்பட்டு அனைத்து திரைகளிலும் XXXX-XXXX-1234 என மறைக்கப்படும்.",
      },
      {
        question: "5 வகை கடன்களுக்கு என்ன ஆவணங்கள் தேவை?",
        answer:
          "PAN மற்றும் மறைக்கப்பட்ட ஆதார் கட்டாயம். சம்பளதாரர்கள் சம்பள ரசீது இணைக்க வேண்டும்; வணிக/அடமானக் கடன்களுக்கு வங்கி அறிக்கை மற்றும் சொத்து ஆவணங்கள் தேவை.",
      },
      {
        question: "அதிகபட்ச கடன் தகுதி எவ்வாறு கணக்கிடப்படுகிறது?",
        answer:
          "மாத நிகர வருமானத்தில் FOIR வரம்பு (50%–60%) மற்றும் நடப்பு EMI கழிவுடன் KYC தயார்நிலையைப் பொறுத்து தகுதித் தொகை கணக்கிடப்படும்.",
      },
      {
        question: "ஆவணங்களைப் பதிவேற்றுவதற்கு முன் ஆலோசகரிடம் பேசலாமா?",
        answer:
          "ஆம். கீழே உள்ள கால் பேக் படிவத்தைப் பூர்த்தி செய்யவும் அல்லது WhatsApp (+91 88985 76593) மூலம் மும்பை குழுவைத் தொடர்பு கொள்ளவும்.",
      },
    ],
  },
  callback: {
    ...EN_EXT.callback,
    eyebrow: "விரைவு ஆலோசகர் உதவி",
    title: "கால் பேக் கோரவும்",
    subtitle: "ஆவணங்களைப் பதிவேற்றுவதற்கு முன் வழிகாட்டலுக்கு உங்கள் பெயர் மற்றும் எண்ணைப் பகிரவும்.",
    nameLabel: "உங்கள் பெயர்*",
    mobileLabel: "10 இலக்க மொபைல் எண்*",
    loanLabel: "கடன் வகை",
    submitBtn: "கால் பேக் கோரிக்கை அனுப்பு",
    whatsappBtn: "வாட்ஸ்அப்பில் பேசவும்",
    successTitle: "கால் பேக் கோரிக்கை பெறப்பட்டது",
    successBody: "மும்பை கடன் குழு உங்கள் கோரிக்கையை முகவர் CRM இல் பதிவு செய்துள்ளது.",
  },
  portalUi: {
    ...EN_EXT.portalUi,
    customerLedgerNav: "வாடிக்கையாளர் பட்டியல்",
    agentFillUpNav: "முகவர் படிவம்",
    callbackLeadsNav: "கால் பேக் லீட்ஸ்",
    downloadBtn: "பதிவிறக்கம்",
  },
};

const TE_EXT: ExtendedTranslation = {
  ...EN_EXT,
  statuses: {
    submitted: "సమర్పించబడింది",
    kyc_verified: "KYC ధృవీకరించబడింది",
    under_review: "సమీక్షలో ఉంది",
    sanctioned: "మంజూరు చేయబడింది",
    disbursed: "చెల్లించబడింది",
    rejected: "తిరస్కరించబడింది",
  },
  sources: { online: "ఆన్‌లైన్ దరఖాస్తు", agent_entry: "ఏజెంట్ ఎంట్రీ" },
  docTypes: {
    pan_card: "PAN కార్డ్ కాపీ",
    aadhaar_front: "ఆధార్ కార్డ్ (ముందు)",
    aadhaar_back: "ఆధార్ కార్డ్ (వెనుక)",
    salary_receipt: "శాలరీ రసీదు",
    bank_statement: "బ్యాంక్ స్టేట్‌మెంట్ (6 నెలలు)",
  },
  vault: {
    ...EN_EXT.vault,
    title: "KYC & శాలరీ రసీదు వాల్ట్",
    autoFetchBtn: "వాల్ట్ నుండి ఆటో-ఫెచ్",
    chooseFile: "ఫైల్ ఎంచుకోండి (.pdf, .jpg, .png)",
    readyToSubmit: "సమర్పించడానికి సిద్ధంగా ఉంది",
  },
  form: {
    ...EN_EXT.form,
    section1Title: "1. దరఖాస్తుదారు & ఆదాయ వివరాలు",
    fullNameLabel: "పూర్తి పేరు (PAN ప్రకారం)*",
    mobileLabel: "10-అంకెల మొబైల్ నంబర్*",
    emailLabel: "ఇమెయిల్ చిరునామా*",
    monthlyIncomeLabel: "నెలవారీ ఆదాయం (₹)*",
    section2Title: "2. లోన్ ఎంపిక & KYC తనిఖీ",
    submitOnlineBtn: "లోన్ దరఖాస్తు సమర్పించండి",
    submitAgentBtn: "ఏజెంట్ డ్యాష్‌బోర్డ్‌లో సేవ్ చేయండి",
    previewTitle: "లైవ్ అర్హత ప్రివ్యూ",
  },
  faq: {
    eyebrow: "దరఖాస్తుదారు మార్గదర్శకాలు",
    title: "తరచుగా అడిగే ప్రశ్నలు",
    subtitle: "CIBIL ప్రభావం, ఆధార్ రక్షణ మరియు మంజూరు సమయాలపై స్పష్టమైన సమాధానాలు.",
    items: [
      {
        question: "Smart EMI లేదా అర్హత తనిఖీ వల్ల నా CIBIL స్కోర్ తగ్గుతుందా?",
        answer:
          "లేదు. మా కాలిక్యులేటర్ కేవలం మీ ఆదాయం (FOIR) మరియు PAN-ఆధార్ ఫార్మాట్ మాత్రమే తనిఖీ చేస్తుంది; అనుమతి లేకుండా ఎలాంటి బ్యూరో ఎంక్వైరీ జరగదు.",
      },
      {
        question: "నా ఆధార్ నంబర్ ఇక్కడ ఎలా సురక్షితంగా ఉంటుంది?",
        answer:
          "మీ 12-అంకెల ఆధార్ UIDAI Verhoeff చెక్‌సమ్ ద్వారా తనిఖీ చేయబడి అన్ని స్క్రీన్‌లలో XXXX-XXXX-1234 గా మాస్క్ చేయబడుతుంది.",
      },
      {
        question: "5 లోన్ విభాగాలకు ఏ పత్రాలు అవసరం?",
        answer:
          "PAN మరియు మాస్క్ చేసిన ఆధార్ తప్పనిసరి. ఉద్యోగులకు శాలరీ రసీదులు, వ్యాపార/మార్ట్‌గేజ్ లోన్‌లకు బ్యాంక్ స్టేట్‌మెంట్ మరియు ఆస్తి పత్రాలు అవసరం.",
      },
      {
        question: "గరిష్ట లోన్ అర్హత ఎలా లెక్కించబడుతుంది?",
        answer:
          "నెలవారీ ఆదాయంలో FOIR పరిమితి (50%–60%) నుండి ప్రస్తుత EMI లను తీసివేసి, PAN, ఆధార్ & శాలరీ ఆధారాల KYC స్కోర్‌తో అర్హత నిర్ణయించబడుతుంది.",
      },
      {
        question: "పత్రాలు అప్‌లోడ్ చేయడానికి ముందు సలహాదారుతో మాట్లాడవచ్చా?",
        answer:
          "అవును. క్రింది కాల్ బ్యాక్ ఫారమ్‌ను ఉపయోగించండి లేదా WhatsApp (+91 88985 76593) ద్వారా ముంబై క్రెడిట్ డెస్క్‌తో మాట్లాడండి.",
      },
    ],
  },
  callback: {
    ...EN_EXT.callback,
    eyebrow: "త్వరిత సలహా సహాయం",
    title: "కాల్ బ్యాక్ అభ్యర్థించండి",
    subtitle: "పత్రాలను అప్‌లోడ్ చేసే ముందు సలహా కోసం మీ పేరు మరియు మొబైల్ నంబర్ ఇవ్వండి.",
    nameLabel: "మీ పేరు*",
    mobileLabel: "10-అంకెల మొబైల్ నంబర్*",
    loanLabel: "లోన్ రకం",
    submitBtn: "కాల్ బ్యాక్ అభ్యర్థన పంపండి",
    whatsappBtn: "వాట్సాప్‌లో చాట్ చేయండి",
    successTitle: "కాల్ బ్యాక్ అభ్యర్థన అందింది",
    successBody: "మా ముంబై క్రెడిట్ డెస్క్ మీ అభ్యర్థనను ఏజెంట్ CRM లో నమోదు చేసింది.",
  },
  portalUi: {
    ...EN_EXT.portalUi,
    customerLedgerNav: "కస్టమర్ జాబితా",
    agentFillUpNav: "ఏజెంట్ ఎంట్రీ ఫారమ్",
    callbackLeadsNav: "కాల్ బ్యాక్ లీడ్స్",
    downloadBtn: "డౌన్‌లోడ్",
  },
};

export const EXTENDED_TRANSLATIONS = {
  en: EN_EXT,
  hi: HI_EXT,
  mr: MR_EXT,
  gu: GU_EXT,
  ta: TA_EXT,
  te: TE_EXT,
} as const;
