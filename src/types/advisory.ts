export type RoutePath =
  | '/'
  | '/work'
  | '/apply'
  | `/work/${string}`
  | `/execution/${string}`
  | `/legal/${string}`;

export interface LegalDocumentSection {
  number: string;
  heading: string;
  summary: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalDocument {
  number: string;
  slug: string;
  route: `/legal/${string}`;
  eyebrow: string;
  shortLabel: string;
  title: string;
  subline: string;
  lastUpdated: string;
  disclaimerNote: string;
  sections: LegalDocumentSection[];
  cta?: {
    label: string;
    route: string;
  };
}

export interface ExecutionModule {
  number: string;
  slug: string;
  route: `/execution/${string}`;
  title: string;
  shortDropdownSubtitle: string;
  outcomeStatement: string;
  imageUrl: string;
  imageAlt: string;
  costlyMyth: {
    headline: string;
    detail: string;
  };
  scopeCovers: string[];
  executivePositioningNote: string;
  modularPairingNote: string;
}

export interface CoreValueTile {
  id: 'plan' | 'structure' | 'deals';
  index: string;
  title: string;
  line: string;
}

export interface CaseStudySnapshotMetric {
  label: string;
  value: string;
}

export interface CaseStudy {
  number: string;
  slug: string;
  route: `/work/${string}`;
  industry: string;
  name: string;
  kind: 'b2b' | 'b2c_app';
  imageUrl?: string;
  imageAlt: string;
  summary: string;
  executiveHeadline: string;
  horizon: string;
  engagementModel: string;
  snapshot: CaseStudySnapshotMetric[];
  behindClosedDoors: {
    heading: string;
    narrative: string[];
    disconnectedInputs: string[];
  };
  planningDiagnosis: {
    heading: string;
    narrative: string[];
    inputToOutputShift: Array<{
      priorInput: string;
      restructuredInput: string;
      commercialOutput: string;
    }>;
  };
  ecosystemAndSalesPolicy: {
    heading: string;
    narrative: string[];
    structuralPillars: string[];
  };
  compoundingOutcome: {
    heading: string;
    narrative: string[];
    verifiedOutcomes: string[];
  };
  optionalExecutionBuildout?: string[];
  /** Optional custom labels and SEO overrides for real commercial case studies */
  disconnectedInputsLabel?: string;
  tableHeaders?: [string, string, string];
  verifiedOutcomesLabel?: string;
  referenceBrandsLabel?: string;
  referenceBrands?: string[];
  hideOptionalExecution?: boolean;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string[];
  visualLayout?: CaseStudyVisualLayout;
}

export interface CaseStudyVisualAsset {
  src: string;
  alt: string;
  label: string;
  caption: string;
  objectPosition?: string;
  fit?: 'cover' | 'contain';
  surface?: 'light' | 'white' | 'blush';
  backdropSrc?: string;
}

export interface CaseStudyVideoShowcase {
  embedUrl: string;
  title: string;
  label: string;
  heading: string;
  caption: string;
}

export interface CaseStudyVisualLayout {
  heroImage: CaseStudyVisualAsset;
  brandsStrip?: {
    src: string;
    alt: string;
    heading: string;
  };
  contextVisual: CaseStudyVisualAsset;
  galleryEyebrow: string;
  galleryHeading: string;
  galleryRowOne: [CaseStudyVisualAsset, CaseStudyVisualAsset];
  galleryRowTwo: [CaseStudyVisualAsset, CaseStudyVisualAsset];
  showcaseBanner: CaseStudyVisualAsset;
  featuredVideo?: CaseStudyVideoShowcase;
  impactMetrics: Array<{
    figure: string;
    label: string;
  }>;
}

export type PaycheckFrequency = 'biweekly' | 'semimonthly' | 'monthly';

export type FinanceModuleKey = 'annual' | 'monthly' | 'paycheck' | 'tax';

export interface FinancePlanInput {
  annualGrossIncome: number;
  effectiveTaxRatePct: number;
  fixedObligationsPct: number;
  wealthReservePct: number;
  paycheckFrequency: PaycheckFrequency;
}

export interface FinancePlanResult {
  annualGrossIncome: number;
  annualTaxReserve: number;
  quarterlyTaxEstimate: number;
  annualNetSpendable: number;
  annualFixedObligations: number;
  annualWealthReserve: number;
  annualDiscretionary: number;
  monthlyNet: number;
  monthlyTaxReserve: number;
  monthlyFixed: number;
  monthlyWealth: number;
  monthlyDiscretionary: number;
  paychecksPerYear: number;
  perPaycheckGross: number;
  perPaycheckTaxReserve: number;
  perPaycheckFixed: number;
  perPaycheckWealth: number;
  perPaycheckDiscretionary: number;
  discretionaryPct: number;
}

export interface PrivateInquiryInput {
  name: string;
  email: string;
  businessRole: string;
  buildNext: string;
}

export interface PrivateInquiryErrors {
  name?: string;
  email?: string;
  businessRole?: string;
  buildNext?: string;
}

export interface PrivateInquiryValidationResult {
  isValid: boolean;
  errors: PrivateInquiryErrors;
}

export interface StoredInquiryRecord {
  id: string;
  submittedAt: string;
  name: string;
  email: string;
  businessRole: string;
  buildNext: string;
}
