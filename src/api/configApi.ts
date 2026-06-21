import axios from "axios";
import { Config, ConfigStatus } from "@/lib/types";

const API_BASE = import.meta.env.VITE_API_BASE_URL;

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    "Content-Type": "application/json",
    "x-api-key": import.meta.env.VITE_API_KEY,
  },
});

// ── Stub data matching real API response ──
let stubConfigs: Config[] = [
  {
    id: "DE#PERSONAL_LOAN_V1",
    marketCode: "DE",
    productId: "PERSONAL_LOAN_V1",
    productName: "Privatkredit",
    status: "ACTIVE",
    version: 1,
    effectiveDate: "2025-01-01",
    market: {
      currency: "EUR",
      language: "de-DE",
      timezone: "Europe/Berlin",
      regulatoryBody: "BaFin",
      dataResidencyRegion: "eu-central-1",
      gdprDataController: null,
      legalEntityId: null,
    },
    product: {
      minAmount: 1000,
      maxAmount: 50000,
      minTermMonths: 12,
      maxTermMonths: 84,
      interestRateModel: "FIXED",
      interestRateMin: 3.9,
      interestRateMax: 14.9,
    },
    workflow: {
      idvEnabled: true,
      idvProvider: "SIGNICAT_EID",
      signicatProfile: "de-eid",
      amlEnabled: true,
      fraudCheckEnabled: true,
      pepScreeningEnabled: true,
      eSigningEnabled: true,
      signingProvider: "SIGNICAT_SIGN",
      documentSet: "DE_STANDARD_V2",
      brokerCallbackEnabled: true,
      outboundSalesEnabled: false,
      referralPortalEnabled: true,
      workflowSteps: null,
    },
    fcc: {
      amlRiskScoreThreshold: 65,
      fraudScoreThreshold: 70,
      manualReviewThreshold: 50,
      sanctionsListIds: ["EU_CONSOLIDATED", "UN_CONSOLIDATED", "OFAC"],
      amlProvider: "SYMPHONY_AI",
      fraudProvider: "THREATMETRIX",
      pepDatabaseVersion: "2025_Q1",
    },
    credit: {
      minCreditScore: 580,
      dtiMaxRatio: 0.4,
      bureauProvider: "SCHUFA",
      scorecardId: "DE_SCORECARD_V3",
      decisionEngineVersion: "DSS_V2",
      bureauConsentWording: null,
    },
    documents: {
      templateSet: "DE_TEMPLATES_V1",
      loanAgreementTemplate: "DE_LOAN_AGREE_V2",
      secciTemplate: "DE_SECCI_V1",
      consentFormTemplate: "DE_CONSENT_V1",
    },
    notifications: {
      emailTemplateSet: "DE_EMAIL_V1",
      smsProvider: "TWILIO_EU",
      supportedLanguages: ["de-DE", "en-GB"],
      customerSupportNumber: null,
      defaultSenderEmail: "no-reply@iorigination.de",
    },
    meta: {
      lastModifiedBy: "system@company.com",
      lastModifiedAt: "2026-04-07T15:38:52.732Z",
      approvedBy: "admin@company.com",
      approvedAt: "2026-04-07T15:38:52.732Z",
      changeComment: null,
    },
    changedBy: ""
  },
  {
    id: "SE#PERSONAL_LOAN_V1",
    marketCode: "SE",
    productId: "PERSONAL_LOAN_V1",
    productName: "Privatlån",
    status: "ACTIVE",
    version: 1,
    effectiveDate: "2025-01-01",
    market: {
      currency: "SEK",
      language: "sv-SE",
      timezone: "Europe/Stockholm",
      regulatoryBody: "Finansinspektionen",
      dataResidencyRegion: "eu-north-1",
      gdprDataController: null,
      legalEntityId: null,
    },
    product: {
      minAmount: 1000,
      maxAmount: 50000,
      minTermMonths: 12,
      maxTermMonths: 84,
      interestRateModel: "FIXED",
      interestRateMin: 3.9,
      interestRateMax: 14.9,
    },
    workflow: {
      idvEnabled: true,
      idvProvider: "SIGNICAT_BANKID",
      signicatProfile: "se-bankid",
      amlEnabled: true,
      fraudCheckEnabled: true,
      pepScreeningEnabled: false,
      eSigningEnabled: true,
      signingProvider: "SIGNICAT_SIGN",
      documentSet: "SE_STANDARD_V2",
      brokerCallbackEnabled: true,
      outboundSalesEnabled: false,
      referralPortalEnabled: true,
      workflowSteps: null,
    },
    fcc: {
      amlRiskScoreThreshold: 60,
      fraudScoreThreshold: 70,
      manualReviewThreshold: 50,
      sanctionsListIds: ["EU_CONSOLIDATED", "OFAC"],
      amlProvider: "SYMPHONY_AI",
      fraudProvider: "THREATMETRIX",
      pepDatabaseVersion: "2025_Q1",
    },
    credit: {
      minCreditScore: 620,
      dtiMaxRatio: 0.4,
      bureauProvider: "UC_SE",
      scorecardId: "SE_SCORECARD_V3",
      decisionEngineVersion: "DSS_V2",
      bureauConsentWording: null,
    },
    documents: {
      templateSet: "SE_TEMPLATES_V1",
      loanAgreementTemplate: "SE_LOAN_AGREE_V2",
      secciTemplate: "SE_SECCI_V1",
      consentFormTemplate: "SE_CONSENT_V1",
    },
    notifications: {
      emailTemplateSet: "SE_EMAIL_V1",
      smsProvider: "TWILIO_EU",
      supportedLanguages: ["sv-SE", "en-GB"],
      customerSupportNumber: null,
      defaultSenderEmail: "no-reply@iorigination.se",
    },
    meta: {
      lastModifiedBy: "system@company.com",
      lastModifiedAt: "2026-04-07T15:38:52.803Z",
      approvedBy: "admin@company.com",
      approvedAt: "2026-04-07T15:38:52.803Z",
      changeComment: null,
    },
    changedBy: ""
  },
  {
    id: "UK#PERSONAL_LOAN_V1",
    marketCode: "UK",
    productId: "PERSONAL_LOAN_V1",
    productName: "Personal Loan",
    status: "PENDING",
    version: 1,
    effectiveDate: null,
    market: null,
    product: {
      minAmount: 1000,
      maxAmount: 50000,
      minTermMonths: 12,
      maxTermMonths: 84,
      interestRateModel: "FIXED",
      interestRateMin: 3.9,
      interestRateMax: 14.9,
    },
    workflow: {
      idvEnabled: true,
      idvProvider: "SIGNICAT_EID",
      signicatProfile: "de-eid",
      amlEnabled: true,
      fraudCheckEnabled: true,
      pepScreeningEnabled: true,
      eSigningEnabled: true,
      signingProvider: "SIGNICAT_SIGN",
      documentSet: "DE_STANDARD_V2",
      brokerCallbackEnabled: true,
      outboundSalesEnabled: false,
      referralPortalEnabled: true,
      workflowSteps: null,
    },
    fcc: {
      amlRiskScoreThreshold: 65,
      fraudScoreThreshold: 70,
      manualReviewThreshold: 50,
      sanctionsListIds: ["EU_CONSOLIDATED", "UN_CONSOLIDATED", "OFAC"],
      amlProvider: "SYMPHONY_AI",
      fraudProvider: "THREATMETRIX",
      pepDatabaseVersion: null,
    },
    credit: {
      minCreditScore: 580,
      dtiMaxRatio: 0.4,
      bureauProvider: "SCHUFA",
      scorecardId: "DE_SCORECARD_V3",
      decisionEngineVersion: "DSS_V2",
      bureauConsentWording: null,
    },
    documents: null,
    notifications: null,
    meta: {
      lastModifiedBy: "editor@company.com",
      lastModifiedAt: "2026-04-07T21:10:58.637Z",
      approvedBy: "editor@company.com",
      approvedAt: "2026-04-07T21:33:18.476Z",
      changeComment: "",
    },
    changedBy: ""
  },
  {
    id: "FI#PERSONAL_LOAN_V1",
    marketCode: "FI",
    productId: "PERSONAL_LOAN_V1",
    productName: "Henkilölaina",
    status: "DRAFT",
    version: 1,
    effectiveDate: null,
    market: null,
    product: {
      minAmount: 1000,
      maxAmount: 50000,
      minTermMonths: 12,
      maxTermMonths: 84,
      interestRateModel: "FIXED",
      interestRateMin: 3.9,
      interestRateMax: 14.9,
    },
    workflow: {
      idvEnabled: true,
      idvProvider: "SIGNICAT_EID",
      signicatProfile: "de-eid",
      amlEnabled: true,
      fraudCheckEnabled: true,
      pepScreeningEnabled: true,
      eSigningEnabled: true,
      signingProvider: "SIGNICAT_SIGN",
      documentSet: "DE_STANDARD_V2",
      brokerCallbackEnabled: true,
      outboundSalesEnabled: false,
      referralPortalEnabled: true,
      workflowSteps: ["AML", "FRAUD", "CREDIT"],
    },
    fcc: {
      amlRiskScoreThreshold: 65,
      fraudScoreThreshold: 70,
      manualReviewThreshold: 50,
      sanctionsListIds: ["EU_CONSOLIDATED", "UN_CONSOLIDATED", "OFAC"],
      amlProvider: "SYMPHONY_AI",
      fraudProvider: "THREATMETRIX",
      pepDatabaseVersion: null,
    },
    credit: {
      minCreditScore: 580,
      dtiMaxRatio: 0.4,
      bureauProvider: "SCHUFA",
      scorecardId: "DE_SCORECARD_V3",
      decisionEngineVersion: "DSS_V2",
      bureauConsentWording: null,
    },
    documents: null,
    notifications: null,
    meta: {
      lastModifiedBy: "editor@company.com",
      lastModifiedAt: "2026-04-07T21:39:35.017Z",
      approvedBy: "editor@company.com",
      approvedAt: "2026-04-07T21:40:00.669Z",
      changeComment: "",
    },
    changedBy: ""
  },
  {
    id: "FR#PERSONAL_LOAN_V1",
    marketCode: "FR",
    productId: "PERSONAL_LOAN_V1",
    productName: "Prêt Personnel",
    status: "REJECTED",
    version: 1,
    effectiveDate: null,
    market: null,
    product: {
      minAmount: 1000,
      maxAmount: 50000,
      minTermMonths: 12,
      maxTermMonths: 84,
      interestRateModel: "FIXED",
      interestRateMin: 3.9,
      interestRateMax: 14.9,
    },
    workflow: {
      idvEnabled: true,
      idvProvider: "SIGNICAT_EID",
      signicatProfile: "de-eid",
      amlEnabled: true,
      fraudCheckEnabled: true,
      pepScreeningEnabled: true,
      eSigningEnabled: true,
      signingProvider: "SIGNICAT_SIGN",
      documentSet: "DE_STANDARD_V2",
      brokerCallbackEnabled: true,
      outboundSalesEnabled: false,
      referralPortalEnabled: true,
      workflowSteps: ["AML", "FRAUD", "CREDIT"],
    },
    fcc: null,
    credit: {
      minCreditScore: 580,
      dtiMaxRatio: 0.4,
      bureauProvider: "SCHUFA",
      scorecardId: "DE_SCORECARD_V3",
      decisionEngineVersion: "DSS_V2",
      bureauConsentWording: null,
    },
    documents: null,
    notifications: null,
    meta: {
      lastModifiedBy: "editor@company.com",
      lastModifiedAt: "2026-04-08T07:02:10.150Z",
      approvedBy: "editor@company.com",
      approvedAt: "2026-04-08T07:04:22.844Z",
      changeComment: "",
    },
    changedBy: ""
  },
];

const USE_REAL_API = true;

export async function fetchAllConfigs(): Promise<Config[]> {
  if (!USE_REAL_API) return Promise.resolve([...stubConfigs]);
  const { data } = await api.get<{ allConfigs: Config[] }>("/api/configs");
  return data.allConfigs;
}

export async function fetchPendingConfigs(): Promise<Config[]> {
  if (!USE_REAL_API) return Promise.resolve(stubConfigs);
  const { data } = await api.get<{ allConfigs: Config[] }>("/api/approvals/pending");
  return data.allConfigs;
}

export async function fetchAuditHistoryConfigs(): Promise<Config[]> {
  if (!USE_REAL_API) {
    const sorted = [...stubConfigs].sort((a, b) => {
      const aDate = a.meta?.lastModifiedAt ?? "";
      const bDate = b.meta?.lastModifiedAt ?? "";
      return new Date(bDate).getTime() - new Date(aDate).getTime();
    });
    return Promise.resolve(sorted);
  }
  const { data } = await api.get<{ allConfigs: Config[] }>("/api/configs/audit/history");
  return data.allConfigs;
}

export async function createConfigApi(
  payload: Partial<Config>
): Promise<Config> {
  if (!USE_REAL_API) {
    const newConfig: Config = {
      id: `${payload.marketCode}#${payload.productId}`,
      marketCode: payload.marketCode || "",
      productId: payload.productId || "",
      productName: payload.productName || "",
      status: "DRAFT",
      version: 1,
      effectiveDate: null,
      market: payload.market || null,
      product: payload.product || null,
      workflow: payload.workflow || null,
      fcc: payload.fcc || null,
      credit: payload.credit || null,
      documents: payload.documents || null,
      notifications: payload.notifications || null,
      meta: {
        lastModifiedBy: "editor@company.com",
        lastModifiedAt: new Date().toISOString(),
        approvedBy: "",
        approvedAt: "",
        changeComment: null,
      },
      changedBy: ""
    };
    stubConfigs.push(newConfig);
    return Promise.resolve(newConfig);
  }
  //TODO : Biswas add real API call here
  const { data } = await api.post<Config>(`/api/configs/${payload.marketCode}/${payload.productId}/draft`, payload);
  return data;
}

export async function updateConfigApi(
  id: string,
  payload: Partial<Config>
): Promise<Config> {
  if (!USE_REAL_API) {
    const idx = stubConfigs.findIndex((c) => c.id === id);
    if (idx === -1) throw new Error("Config not found");
    stubConfigs[idx] = {
      ...stubConfigs[idx],
      ...payload,
      meta: {
        ...stubConfigs[idx].meta!,
        lastModifiedAt: new Date().toISOString(),
        lastModifiedBy: "editor@company.com",
      },
    };
    return Promise.resolve({ ...stubConfigs[idx] });
  }
  const { data } = await api.post<Config>(`/api/configs/${payload.marketCode}/${payload.productId}/draft`, payload);
  return data;
}

export async function approveConfigApi(id: string): Promise<Config> {
  if (!USE_REAL_API) {
    return updateConfigApi(id, { status: "ACTIVE" });
  }
  const { data } = await api.post<Config>(`/api/approvals/${id}/approve`);
  return data;
}

export async function rejectConfigApi(id: string): Promise<Config> {
  if (!USE_REAL_API) {
    return updateConfigApi(id, { status: "REJECTED" });
  }
  const { data } = await api.post<Config>(`/api/approvals/${id}/reject`);
  return data;
}

export async function submitForApprovalApi(id: string): Promise<Config> {
  if (!USE_REAL_API) {
    return updateConfigApi(id, { status: "PENDING" });
  }
  const { data } = await api.patch<Config>(`/api/configs/${id}/submit`);
  return data;
}
