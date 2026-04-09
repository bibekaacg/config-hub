export type UserRole = "editor" | "approver";

export interface User {
  email: string;
  role: UserRole;
}

export type ConfigStatus = "ACTIVE" | "DRAFT" | "PENDING" | "REJECTED";

export interface MarketConfig {
  currency: string;
  language: string;
  timezone: string;
  regulatoryBody: string;
  dataResidencyRegion: string;
  gdprDataController: string | null;
  legalEntityId: string | null;
}

export interface ProductConfig {
  minAmount: number;
  maxAmount: number;
  minTermMonths: number;
  maxTermMonths: number;
  interestRateModel: string;
  interestRateMin: number;
  interestRateMax: number;
}

export interface WorkflowConfig {
  idvEnabled: boolean;
  idvProvider: string;
  signicatProfile: string;
  amlEnabled: boolean;
  fraudCheckEnabled: boolean;
  pepScreeningEnabled: boolean;
  eSigningEnabled: boolean;
  signingProvider: string;
  documentSet: string;
  brokerCallbackEnabled: boolean;
  outboundSalesEnabled: boolean;
  referralPortalEnabled: boolean;
  workflowSteps: string[] | null;
}

export interface FccConfig {
  amlRiskScoreThreshold: number;
  fraudScoreThreshold: number;
  manualReviewThreshold: number;
  sanctionsListIds: string[];
  amlProvider: string;
  fraudProvider: string;
  pepDatabaseVersion: string | null;
}

export interface CreditConfig {
  minCreditScore: number;
  dtiMaxRatio: number;
  bureauProvider: string;
  scorecardId: string;
  decisionEngineVersion: string;
  bureauConsentWording: string | null;
}

export interface DocumentsConfig {
  templateSet: string;
  loanAgreementTemplate: string;
  secciTemplate: string;
  consentFormTemplate: string;
}

export interface NotificationsConfig {
  emailTemplateSet: string;
  smsProvider: string;
  supportedLanguages: string[];
  customerSupportNumber: string | null;
  defaultSenderEmail: string;
}

export interface MetaConfig {
  lastModifiedBy: string;
  lastModifiedAt: string;
  approvedBy: string;
  approvedAt: string;
  changeComment: string | null;
}

export interface Config {
  id: string;
  marketCode: string;
  productId: string;
  productName: string;
  status: ConfigStatus;
  version: number;
  effectiveDate: string | null;
  market: MarketConfig | null;
  product: ProductConfig | null;
  workflow: WorkflowConfig | null;
  fcc: FccConfig | null;
  credit: CreditConfig | null;
  documents: DocumentsConfig | null;
  notifications: NotificationsConfig | null;
  meta: MetaConfig | null;
  changedBy: string | null;
  newValue?: {
    credit?: {
      bureauProvider?: string;
      minCreditScore?: number;
    };
    fcc?: {
      amlRiskScoreThreshold?: number;
    }
  }

}
