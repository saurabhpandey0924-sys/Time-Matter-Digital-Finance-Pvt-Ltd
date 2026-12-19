"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  DEMO_USERS,
  INITIAL_APPLICATIONS,
  INITIAL_AUDIT_LOGS,
  INITIAL_CALLBACK_REQUESTS,
  INITIAL_DOCUMENTS,
  INITIAL_JOIN_REQUESTS,
  INITIAL_LOAN_PRODUCTS,
  INITIAL_SOCIAL_POSTS,
} from "./seed-data";
import {
  calculateSmartEligibility,
  maskAadhaar,
  maskPan,
  validateAadhaar,
  validatePan,
} from "./finance";
import type {
  ApplicationSource,
  ApplicationStatus,
  AuditLogEntry,
  CallbackRequest,
  CallbackStatus,
  CustomerDocument,
  DocumentType,
  EmploymentType,
  JoinRequest,
  LoanApplication,
  LoanCategorySlug,
  LoanProductConfig,
  SalaryExtractionMeta,
  SessionUser,
  SocialPlatform,
  SocialPost,
  UserRole,
} from "./types";

const STORAGE_KEY = "tmdf_portal_state_v3";

interface PersistedState {
  loanProducts: LoanProductConfig[];
  applications: LoanApplication[];
  documents: CustomerDocument[];
  socialPosts: SocialPost[];
  joinRequests: JoinRequest[];
  callbackRequests: CallbackRequest[];
  auditLogs: AuditLogEntry[];
  currentUser: SessionUser | null;
}

export interface NewApplicationPayload {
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
  aadhaarNumber: string;
  loanCategory: LoanCategorySlug;
  requestedAmount: number;
  tenureMonths: number;
  agentNotes?: string;
  attachedDocuments: Array<{
    docType: DocumentType;
    fileName: string;
    mimeType: string;
    fileSizeBytes: number;
    dataUrl?: string;
    salaryMeta?: SalaryExtractionMeta;
  }>;
  reusedDocumentIds?: string[];
}

interface PortalContextValue extends PersistedState {
  hydrated: boolean;
  loginAsRole: (role: UserRole, customUser?: Partial<SessionUser>) => SessionUser;
  logout: () => void;
  submitLoanApplication: (payload: NewApplicationPayload) => LoanApplication;
  updateApplicationStatus: (
    appId: string,
    status: ApplicationStatus,
    agentNotes?: string,
    assignedAgentName?: string
  ) => void;
  fetchCustomerVaultDocs: (phoneOrPan: string) => CustomerDocument[];
  attachDocumentToApplication: (
    appId: string,
    doc: Omit<CustomerDocument, "id" | "uploadedAt">
  ) => CustomerDocument;
  recordAuditEvent: (
    action: AuditLogEntry["action"],
    targetRef: string,
    details: string
  ) => void;
  updateLoanProduct: (slug: LoanCategorySlug, updates: Partial<LoanProductConfig>) => void;
  publishSocialPost: (input: {
    platform: SocialPlatform;
    title: string;
    caption: string;
    tag: string;
    permalink: string;
    imageUrl?: string;
  }) => SocialPost;
  toggleSocialPostVisibility: (postId: string) => void;
  submitJoinRequest: (
    input: Omit<JoinRequest, "id" | "status" | "submittedAt">
  ) => JoinRequest;
  updateJoinRequestStatus: (
    id: string,
    status: JoinRequest["status"]
  ) => void;
  submitCallbackRequest: (input: {
    fullName: string;
    mobile: string;
    loanCategory: LoanCategorySlug;
    preferredLanguage: string;
  }) => CallbackRequest;
  updateCallbackStatus: (id: string, status: CallbackStatus) => void;
  resetDemoState: () => void;
}

const DEFAULT_STATE: PersistedState = {
  loanProducts: INITIAL_LOAN_PRODUCTS,
  applications: INITIAL_APPLICATIONS,
  documents: INITIAL_DOCUMENTS,
  socialPosts: INITIAL_SOCIAL_POSTS,
  joinRequests: INITIAL_JOIN_REQUESTS,
  callbackRequests: INITIAL_CALLBACK_REQUESTS,
  auditLogs: INITIAL_AUDIT_LOGS,
  currentUser: null,
};

const PortalContext = createContext<PortalContextValue | null>(null);

function makeId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

function saveToStorage(state: PersistedState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Fallback if uploaded file dataUrls exceed browser quota
    const trimmed: PersistedState = {
      ...state,
      documents: state.documents.map((d) => ({ ...d, dataUrl: undefined })),
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
    } catch {
      // Ignore storage failures in private browsing
    }
  }
}

export function PortalProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedState>;
        setState({
          loanProducts: parsed.loanProducts?.length ? parsed.loanProducts : INITIAL_LOAN_PRODUCTS,
          applications: parsed.applications ?? INITIAL_APPLICATIONS,
          documents: parsed.documents ?? INITIAL_DOCUMENTS,
          socialPosts: parsed.socialPosts ?? INITIAL_SOCIAL_POSTS,
          joinRequests: parsed.joinRequests ?? INITIAL_JOIN_REQUESTS,
          callbackRequests: parsed.callbackRequests ?? INITIAL_CALLBACK_REQUESTS,
          auditLogs: parsed.auditLogs ?? INITIAL_AUDIT_LOGS,
          currentUser: parsed.currentUser ?? null,
        });
      }
    } catch {
      setState(DEFAULT_STATE);
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue) as PersistedState;
          setState(parsed);
        } catch {
          // Ignore malformed cross-tab data
        }
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const commitState = useCallback(
    (updater: (prev: PersistedState) => PersistedState) => {
      setState((prev) => {
        const next = updater(prev);
        saveToStorage(next);
        return next;
      });
    },
    []
  );

  const loginAsRole = useCallback(
    (role: UserRole, customUser?: Partial<SessionUser>): SessionUser => {
      const base = DEMO_USERS[role];
      const user: SessionUser = {
        ...base,
        ...customUser,
        role,
      };
      commitState((prev) => ({ ...prev, currentUser: user }));
      return user;
    },
    [commitState]
  );

  const logout = useCallback(() => {
    commitState((prev) => ({ ...prev, currentUser: null }));
  }, [commitState]);

  const submitLoanApplication = useCallback(
    (payload: NewApplicationPayload): LoanApplication => {
      const product =
        state.loanProducts.find((p) => p.slug === payload.loanCategory) ??
        INITIAL_LOAN_PRODUCTS[0]!;

      const panCheck = validatePan(payload.panNumber);
      const aadhaarCheck = validateAadhaar(payload.aadhaarNumber);
      const hasSalaryDoc =
        payload.attachedDocuments.some((d) => d.docType === "salary_receipt") ||
        (payload.reusedDocumentIds?.length ?? 0) > 0;

      const eligibility = calculateSmartEligibility(
        {
          loanCategory: payload.loanCategory,
          employmentType: payload.employmentType,
          monthlyIncome: payload.monthlyIncome,
          existingEmi: payload.existingEmi,
          requestedAmount: payload.requestedAmount,
          tenureMonths: payload.tenureMonths,
          panValid: panCheck.valid,
          aadhaarValid: aadhaarCheck.valid,
          salarySlipAttached: hasSalaryDoc,
        },
        product
      );

      const appId = makeId("app");
      const nowIso = new Date().toISOString();
      const serial = Math.floor(4200 + Math.random() * 5700);
      const panUpper = payload.panNumber.trim().toUpperCase();
      const panMaskedVal = maskPan(panUpper);

      const newDocs: CustomerDocument[] = payload.attachedDocuments.map((d) => ({
        id: makeId("doc"),
        customerPhone: payload.customerPhone.trim(),
        customerPanMasked: panMaskedVal,
        applicationId: appId,
        docType: d.docType,
        fileName: d.fileName,
        mimeType: d.mimeType,
        fileSizeBytes: d.fileSizeBytes,
        uploadedAt: nowIso,
        uploadedByRole: payload.source === "agent_entry" ? "agent" : "customer",
        verified: payload.source === "agent_entry",
        dataUrl: d.dataUrl,
        salaryMeta: d.salaryMeta,
      }));

      const allDocIds = [
        ...(payload.reusedDocumentIds ?? []),
        ...newDocs.map((d) => d.id),
      ];

      const newApp: LoanApplication = {
        id: appId,
        applicationNo: `TMDF-2026-${serial}`,
        source: payload.source,
        customerName: payload.customerName.trim(),
        customerEmail: payload.customerEmail.trim(),
        customerPhone: payload.customerPhone.trim(),
        age: payload.age,
        city: payload.city.trim(),
        employmentType: payload.employmentType,
        monthlyIncome: payload.monthlyIncome,
        existingEmi: payload.existingEmi,
        panNumber: panUpper,
        panMasked: panMaskedVal,
        aadhaarMasked: maskAadhaar(payload.aadhaarNumber),
        kycVerifiedScore: eligibility.kycReadinessScore,
        loanCategory: payload.loanCategory,
        requestedAmount: payload.requestedAmount,
        eligibleAmount: eligibility.maxEligibleAmount,
        interestRate: eligibility.smartInterestRate,
        tenureMonths: payload.tenureMonths,
        estimatedEmi: eligibility.estimatedEmi,
        status: payload.source === "agent_entry" ? "kyc_verified" : "submitted",
        assignedAgentName:
          payload.source === "agent_entry"
            ? state.currentUser?.name ?? "Rohan Kulkarni"
            : "Unassigned",
        agentNotes:
          payload.agentNotes?.trim() ||
          (payload.source === "agent_entry"
            ? "Entered directly via Agent Assisted Desk."
            : "Submitted online by customer; awaiting agent verification."),
        documentIds: allDocIds,
        createdAt: nowIso,
        updatedAt: nowIso,
      };

      const logEntry: AuditLogEntry = {
        id: makeId("aud"),
        actorName:
          payload.source === "agent_entry"
            ? state.currentUser?.name ?? "Desk Agent"
            : payload.customerName.trim(),
        actorRole: payload.source === "agent_entry" ? "agent" : "customer",
        action: payload.source === "agent_entry" ? "AGENT_ENTRY" : "STATUS_UPDATE",
        targetRef: newApp.applicationNo,
        details: `${payload.source === "agent_entry" ? "Agent filled" : "Customer applied"} for ${product.name} (${newDocs.length} new docs, ${payload.reusedDocumentIds?.length ?? 0} vault-fetched)`,
        timestamp: nowIso,
      };

      commitState((prev) => ({
        ...prev,
        applications: [newApp, ...prev.applications],
        documents: [...newDocs, ...prev.documents],
        auditLogs: [logEntry, ...prev.auditLogs].slice(0, 100),
      }));

      return newApp;
    },
    [commitState, state.currentUser?.name, state.loanProducts]
  );

  const updateApplicationStatus = useCallback(
    (
      appId: string,
      status: ApplicationStatus,
      agentNotes?: string,
      assignedAgentName?: string
    ) => {
      const nowIso = new Date().toISOString();
      commitState((prev) => {
        const target = prev.applications.find((a) => a.id === appId);
        const log: AuditLogEntry | null = target
          ? {
              id: makeId("aud"),
              actorName: prev.currentUser?.name ?? "Agent User",
              actorRole: prev.currentUser?.role ?? "agent",
              action: "STATUS_UPDATE",
              targetRef: target.applicationNo,
              details: `Changed status from ${target.status} to ${status}`,
              timestamp: nowIso,
            }
          : null;

        return {
          ...prev,
          applications: prev.applications.map((a) =>
            a.id === appId
              ? {
                  ...a,
                  status,
                  agentNotes: agentNotes !== undefined ? agentNotes : a.agentNotes,
                  assignedAgentName:
                    assignedAgentName !== undefined
                      ? assignedAgentName
                      : a.assignedAgentName === "Unassigned"
                      ? prev.currentUser?.name ?? "Rohan Kulkarni"
                      : a.assignedAgentName,
                  updatedAt: nowIso,
                }
              : a
          ),
          auditLogs: log ? [log, ...prev.auditLogs].slice(0, 100) : prev.auditLogs,
        };
      });
    },
    [commitState]
  );

  const fetchCustomerVaultDocs = useCallback(
    (phoneOrPan: string): CustomerDocument[] => {
      const query = phoneOrPan.trim().toUpperCase();
      if (!query) return [];
      const maskedQuery = query.length === 10 && /^[A-Z]/.test(query) ? maskPan(query) : query;
      return state.documents.filter(
        (doc) =>
          doc.customerPhone === phoneOrPan.trim() ||
          doc.customerPanMasked.toUpperCase() === maskedQuery ||
          doc.customerPanMasked.toUpperCase() === query
      );
    },
    [state.documents]
  );

  const attachDocumentToApplication = useCallback(
    (
      appId: string,
      docInput: Omit<CustomerDocument, "id" | "uploadedAt">
    ): CustomerDocument => {
      const nowIso = new Date().toISOString();
      const doc: CustomerDocument = {
        ...docInput,
        id: makeId("doc"),
        uploadedAt: nowIso,
      };
      commitState((prev) => ({
        ...prev,
        documents: [doc, ...prev.documents],
        applications: prev.applications.map((a) =>
          a.id === appId
            ? {
                ...a,
                documentIds: Array.from(new Set([...a.documentIds, doc.id])),
                updatedAt: nowIso,
              }
            : a
        ),
      }));
      return doc;
    },
    [commitState]
  );

  const recordAuditEvent = useCallback(
    (action: AuditLogEntry["action"], targetRef: string, details: string) => {
      const nowIso = new Date().toISOString();
      commitState((prev) => ({
        ...prev,
        auditLogs: [
          {
            id: makeId("aud"),
            actorName: prev.currentUser?.name ?? "Desk Employee",
            actorRole: prev.currentUser?.role ?? "agent",
            action,
            targetRef,
            details,
            timestamp: nowIso,
          },
          ...prev.auditLogs,
        ].slice(0, 100),
      }));
    },
    [commitState]
  );

  const updateLoanProduct = useCallback(
    (slug: LoanCategorySlug, updates: Partial<LoanProductConfig>) => {
      const nowIso = new Date().toISOString();
      commitState((prev) => {
        const rateLog: AuditLogEntry = {
          id: makeId("aud"),
          actorName: prev.currentUser?.name ?? "Admin",
          actorRole: "admin",
          action: "RATE_UPDATE",
          targetRef: slug.toUpperCase(),
          details: `Updated ${slug} loan configuration rules`,
          timestamp: nowIso,
        };
        return {
          ...prev,
          loanProducts: prev.loanProducts.map((p) =>
            p.slug === slug ? { ...p, ...updates } : p
          ),
          auditLogs: [rateLog, ...prev.auditLogs].slice(0, 100),
        };
      });
    },
    [commitState]
  );

  const publishSocialPost = useCallback(
    (input: {
      platform: SocialPlatform;
      title: string;
      caption: string;
      tag: string;
      permalink: string;
      imageUrl?: string;
    }): SocialPost => {
      const nowIso = new Date().toISOString();
      const post: SocialPost = {
        id: makeId("soc"),
        platform: input.platform,
        externalId: `${input.platform === "instagram" ? "ig" : "fb"}_${Date.now()}`,
        title: input.title.trim(),
        caption: input.caption.trim(),
        tag: input.tag.trim(),
        mediaStyle: input.imageUrl ? "custom" : input.platform === "instagram" ? "gradient-navy" : "gradient-emerald",
        imageUrl: input.imageUrl,
        permalink: input.permalink.trim() || `https://${input.platform}.com`,
        likes: 1,
        publishedAt: nowIso,
        isVisible: true,
        syncedVia: "meta_webhook",
      };

      const socialLog: AuditLogEntry = {
        id: makeId("aud"),
        actorName: "Meta Graph Sync",
        actorRole: "admin",
        action: "SOCIAL_SYNC",
        targetRef: post.externalId,
        details: `Auto-updated site feed from ${input.platform}: "${post.title}"`,
        timestamp: nowIso,
      };

      commitState((prev) => ({
        ...prev,
        socialPosts: [post, ...prev.socialPosts],
        auditLogs: [socialLog, ...prev.auditLogs].slice(0, 100),
      }));

      return post;
    },
    [commitState]
  );

  const toggleSocialPostVisibility = useCallback(
    (postId: string) => {
      commitState((prev) => ({
        ...prev,
        socialPosts: prev.socialPosts.map((p) =>
          p.id === postId ? { ...p, isVisible: !p.isVisible } : p
        ),
      }));
    },
    [commitState]
  );

  const submitJoinRequest = useCallback(
    (input: Omit<JoinRequest, "id" | "status" | "submittedAt">): JoinRequest => {
      const req: JoinRequest = {
        ...input,
        id: makeId("join"),
        status: "pending",
        submittedAt: new Date().toISOString(),
      };
      commitState((prev) => ({
        ...prev,
        joinRequests: [req, ...prev.joinRequests],
      }));
      return req;
    },
    [commitState]
  );

  const updateJoinRequestStatus = useCallback(
    (id: string, status: JoinRequest["status"]) => {
      commitState((prev) => ({
        ...prev,
        joinRequests: prev.joinRequests.map((r) =>
          r.id === id ? { ...r, status } : r
        ),
      }));
    },
    [commitState]
  );

  const submitCallbackRequest = useCallback(
    (input: {
      fullName: string;
      mobile: string;
      loanCategory: LoanCategorySlug;
      preferredLanguage: string;
    }): CallbackRequest => {
      const cb: CallbackRequest = {
        ...input,
        id: makeId("cb"),
        status: "new",
        submittedAt: new Date().toISOString(),
      };
      commitState((prev) => ({
        ...prev,
        callbackRequests: [cb, ...(prev.callbackRequests ?? [])],
      }));
      return cb;
    },
    [commitState]
  );

  const updateCallbackStatus = useCallback(
    (id: string, status: CallbackStatus) => {
      commitState((prev) => ({
        ...prev,
        callbackRequests: (prev.callbackRequests ?? []).map((item) =>
          item.id === id ? { ...item, status } : item
        ),
      }));
    },
    [commitState]
  );

  const resetDemoState = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState(DEFAULT_STATE);
  }, []);

  return (
    <PortalContext.Provider
      value={{
        ...state,
        hydrated,
        loginAsRole,
        logout,
        submitLoanApplication,
        updateApplicationStatus,
        fetchCustomerVaultDocs,
        attachDocumentToApplication,
        recordAuditEvent,
        updateLoanProduct,
        publishSocialPost,
        toggleSocialPostVisibility,
        submitJoinRequest,
        updateJoinRequestStatus,
        submitCallbackRequest,
        updateCallbackStatus,
        resetDemoState,
      }}
    >
      {children}
    </PortalContext.Provider>
  );
}

export function usePortalStore(): PortalContextValue {
  const ctx = useContext(PortalContext);
  if (!ctx) {
    throw new Error("usePortalStore must be used inside <PortalProvider>");
  }
  return ctx;
}
