import type {
  CaseStudy,
  ExecutionModule,
  FinancePlanInput,
  FinancePlanResult,
  LegalDocument,
  PaycheckFrequency,
  PrivateInquiryErrors,
  PrivateInquiryInput,
  PrivateInquiryValidationResult,
} from '../types/advisory';

export function getPaychecksPerYear(frequency: PaycheckFrequency): number {
  switch (frequency) {
    case 'biweekly':
      return 26;
    case 'semimonthly':
      return 24;
    case 'monthly':
      return 12;
  }
}

export function clampNumber(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function calculateFinancePlan(input: FinancePlanInput): FinancePlanResult {
  const annualGrossIncome = clampNumber(input.annualGrossIncome, 12000, 10000000);
  const effectiveTaxRatePct = clampNumber(input.effectiveTaxRatePct, 5, 55);
  const fixedObligationsPct = clampNumber(input.fixedObligationsPct, 10, 75);
  const maxWealthPct = Math.max(0, 95 - fixedObligationsPct);
  const wealthReservePct = clampNumber(input.wealthReservePct, 0, maxWealthPct);
  const discretionaryPct = Math.max(0, 100 - fixedObligationsPct - wealthReservePct);

  const annualTaxReserve = Math.round((annualGrossIncome * effectiveTaxRatePct) / 100);
  const quarterlyTaxEstimate = Math.round(annualTaxReserve / 4);
  const annualNetSpendable = annualGrossIncome - annualTaxReserve;

  const annualFixedObligations = Math.round((annualNetSpendable * fixedObligationsPct) / 100);
  const annualWealthReserve = Math.round((annualNetSpendable * wealthReservePct) / 100);
  const annualDiscretionary =
    annualNetSpendable - annualFixedObligations - annualWealthReserve;

  const paychecksPerYear = getPaychecksPerYear(input.paycheckFrequency);

  return {
    annualGrossIncome,
    annualTaxReserve,
    quarterlyTaxEstimate,
    annualNetSpendable,
    annualFixedObligations,
    annualWealthReserve,
    annualDiscretionary,
    monthlyNet: Math.round(annualNetSpendable / 12),
    monthlyTaxReserve: Math.round(annualTaxReserve / 12),
    monthlyFixed: Math.round(annualFixedObligations / 12),
    monthlyWealth: Math.round(annualWealthReserve / 12),
    monthlyDiscretionary: Math.round(annualDiscretionary / 12),
    paychecksPerYear,
    perPaycheckGross: Math.round(annualGrossIncome / paychecksPerYear),
    perPaycheckTaxReserve: Math.round(annualTaxReserve / paychecksPerYear),
    perPaycheckFixed: Math.round(annualFixedObligations / paychecksPerYear),
    perPaycheckWealth: Math.round(annualWealthReserve / paychecksPerYear),
    perPaycheckDiscretionary: Math.round(annualDiscretionary / paychecksPerYear),
    discretionaryPct,
  };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validatePrivateInquiry(
  input: PrivateInquiryInput
): PrivateInquiryValidationResult {
  const errors: PrivateInquiryErrors = {};

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Enter your name.';
  }

  if (!input.email.trim() || !EMAIL_PATTERN.test(input.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }

  if (!input.businessRole.trim() || input.businessRole.trim().length < 3) {
    errors.businessRole = 'Enter your business name and role.';
  }

  if (!input.buildNext.trim() || input.buildNext.trim().length < 15) {
    errors.buildNext = 'Share what you want to build next (at least 15 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function findCaseStudyBySlug(
  slug: string,
  studies: CaseStudy[]
): CaseStudy | undefined {
  const normalizedSlug =
    slug === 'liftoff-finance-app' ? 'lift-off-finance-app' : slug;
  return studies.find((study) => study.slug === normalizedSlug);
}

export function getAdjacentCaseStudies(
  slug: string,
  studies: CaseStudy[]
): { previous: CaseStudy | null; next: CaseStudy | null } {
  const index = studies.findIndex((study) => study.slug === slug);
  if (index === -1) {
    return { previous: null, next: null };
  }
  return {
    previous: index > 0 ? studies[index - 1] : null,
    next: index < studies.length - 1 ? studies[index + 1] : studies[0],
  };
}

export function findExecutionModuleBySlug(
  slug: string,
  modules: ExecutionModule[]
): ExecutionModule | undefined {
  return modules.find((item) => item.slug === slug);
}

export function getAdjacentExecutionModules(
  slug: string,
  modules: ExecutionModule[]
): { previous: ExecutionModule | null; next: ExecutionModule | null } {
  const index = modules.findIndex((item) => item.slug === slug);
  if (index === -1 || modules.length === 0) {
    return { previous: null, next: null };
  }
  return {
    previous: index > 0 ? modules[index - 1] : modules[modules.length - 1],
    next: index < modules.length - 1 ? modules[index + 1] : modules[0],
  };
}

export function findLegalDocumentBySlug(
  slug: string,
  documents: LegalDocument[]
): LegalDocument | undefined {
  return documents.find((doc) => doc.slug === slug);
}

export function getAdjacentLegalDocuments(
  slug: string,
  documents: LegalDocument[]
): { previous: LegalDocument | null; next: LegalDocument | null } {
  const index = documents.findIndex((doc) => doc.slug === slug);
  if (index === -1 || documents.length === 0) {
    return { previous: null, next: null };
  }
  return {
    previous: index > 0 ? documents[index - 1] : documents[documents.length - 1],
    next: index < documents.length - 1 ? documents[index + 1] : documents[0],
  };
}
