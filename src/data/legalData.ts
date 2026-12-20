import type { LegalDocument } from '../types/advisory';

export const LEGAL_ENTITY_LINE =
  '[Legal Company Name] · Reg. No.: [Business Registration Number / ID]';

export const LEGAL_DOCUMENTS: LegalDocument[] = [
  {
    number: '01',
    slug: 'privacy-policy',
    route: '/legal/privacy-policy',
    eyebrow: 'LEGAL · 01',
    shortLabel: 'Privacy Policy',
    title: 'Privacy Policy',
    subline:
      'How Lift Off Nexus handles inquiry information, website analytics, and your data protection rights.',
    lastUpdated: '[Month DD, YYYY]',
    disclaimerNote:
      'Template notice: Please review this Privacy Policy with qualified local legal counsel and replace bracketed placeholders ([Legal Company Name], contact email, and jurisdiction details) prior to final public launch.',
    sections: [
      {
        number: '01',
        heading: 'Information Collected Through Inquiry Forms',
        summary: 'Limited strictly to what is voluntarily submitted.',
        paragraphs: [
          'When you submit a Private Inquiry or contact Lift Off Nexus directly, we collect the information you choose to provide—such as your full name, business email address, company name and role, and summary of what you intend to build next.',
          'We do not sell, rent, or trade prospective partner data with third-party brokers, advertising networks, or unrelated marketers.',
        ],
      },
      {
        number: '02',
        heading: 'Cookies & Minimal Analytics',
        summary: 'Functional performance without intrusive tracking.',
        paragraphs: [
          'This website may use essential technical storage (such as local browser state) to preserve smooth navigation and user experience. Where privacy-respecting analytics are enabled, aggregated traffic metrics (page visits, referring sources, and device types) are used solely to evaluate site reliability and clarity.',
          'You may control or disable cookies at any time through your browser preferences. Disabling non-essential cookies will not block access to core content.',
        ],
      },
      {
        number: '03',
        heading: 'How Information Is Used & Protected',
        summary: 'Used strictly for evaluating mutual fit and communication.',
        paragraphs: [
          'Submitted details are used solely to review partnership fit, respond to direct correspondence, maintain internal records for active engagements, and comply with applicable legal or tax obligations.',
          'We apply reasonable administrative and technical safeguards to protect personal and commercial information against unauthorized access, loss, or misuse. While no digital transmission is completely infallible, we restrict access to authorized personnel and bound advisors under confidentiality duties.',
        ],
      },
      {
        number: '04',
        heading: 'Data Retention',
        summary: 'Kept only as long as commercially or legally required.',
        paragraphs: [
          'Inquiry records are retained only for as long as necessary to evaluate a potential engagement, maintain active client documentation, or satisfy statutory recordkeeping obligations under [Applicable Jurisdiction] law, after which they are securely deleted or anonymized.',
        ],
      },
      {
        number: '05',
        heading: 'Your Data Protection Rights',
        summary: 'Access, correction, and deletion upon request.',
        paragraphs: [
          'Depending on your jurisdiction (including GDPR, CCPA/CPRA, or comparable regional statutes), you may have the right to:',
        ],
        bullets: [
          'Request access to the personal information we hold regarding you.',
          'Request correction of inaccurate or incomplete details.',
          'Request deletion of inquiry records, subject to legal retention rules.',
          'Withdraw consent or object to specific non-essential processing.',
        ],
      },
      {
        number: '06',
        heading: 'Business Contact & Data Requests',
        summary: 'Direct channel for privacy inquiries.',
        paragraphs: [
          'To exercise your rights or submit a privacy question, contact [Legal Company Name] (Reg. No.: [Business Registration Number / ID]) at privacy@[yourdomain.com] or via our mailing address at [Registered Business Address].',
        ],
      },
    ],
  },
  {
    number: '02',
    slug: 'terms-and-conditions',
    route: '/legal/terms-and-conditions',
    eyebrow: 'LEGAL · 02',
    shortLabel: 'Terms & Conditions',
    title: 'Terms & Conditions',
    subline:
      'Standard governing terms covering website access, intellectual property, advisory disclaimers, and acceptable use.',
    lastUpdated: '[Month DD, YYYY]',
    disclaimerNote:
      'Template notice: These Terms & Conditions are provided as a structured baseline. Review with qualified local legal counsel and complete bracketed entity and governing law placeholders before final launch.',
    sections: [
      {
        number: '01',
        heading: 'Acceptance of Terms',
        summary: 'Governs access to Lift Off Nexus web properties.',
        paragraphs: [
          'By accessing or browsing this website operated by [Legal Company Name] doing business as Lift Off Nexus (“Lift Off Nexus,” “we,” or “us”), you agree to comply with these Terms & Conditions and all applicable laws. If you do not agree with any provision, please discontinue use of the site.',
        ],
      },
      {
        number: '02',
        heading: 'Intellectual Property',
        summary: 'All frameworks, copy, and visual assets remain protected.',
        paragraphs: [
          'All editorial copy, strategic methodologies, architectural frameworks, visual assets, photography, graphics, code, and trademarks displayed on this website—including the Lift Off Nexus name and structure—are the exclusive intellectual property of Lift Off Nexus or its respective licensors.',
          'No portion of this website may be reproduced, copied, resold, repackaged, or distributed for commercial use without prior written authorization.',
        ],
      },
      {
        number: '03',
        heading: 'Advisory Disclaimers & No Revenue Guarantees',
        summary: 'Commercial outcomes require mutual execution.',
        paragraphs: [
          'Content published on this website—including case study narratives, strategic concepts, and optional execution module descriptions—is provided strictly for informational and illustrative purposes. It does not constitute legal, tax, accounting, or regulated investment advice.',
          'Lift Off Nexus provides executive strategy, commercial direction, and optional team-deployed infrastructure. No guaranteed revenue, profit margin, or commercial outcome is promised without disciplined, mutual execution by both parties, market viability, and a separately countersigned written agreement.',
        ],
      },
      {
        number: '04',
        heading: 'Acceptable Use',
        summary: 'Respectful, lawful interaction only.',
        paragraphs: [
          'You agree not to misuse this website, submit false or bad-faith inquiries, attempt unauthorized access to backend systems or source infrastructure, scrape proprietary content, or transmit unlawful, defamatory, or malicious material.',
        ],
      },
      {
        number: '05',
        heading: 'Limitation of Liability',
        summary: 'Standard cap on indirect website-use damages.',
        paragraphs: [
          'To the fullest extent permitted by law, Lift Off Nexus, its principal, and its execution team shall not be liable for any indirect, incidental, consequential, or punitive damages arising from your access to or reliance upon materials presented on this website. Binding commercial terms and liability allocations are governed exclusively by executed client contracts.',
        ],
      },
      {
        number: '06',
        heading: 'Governing Law & Jurisdiction',
        summary: 'Placeholder for your registered legal venue.',
        paragraphs: [
          'These Terms & Conditions shall be governed by and construed in accordance with the laws of [Governing Jurisdiction / State / Country], without regard to conflict-of-law principles. Any disputes arising from website use shall be subject to the exclusive jurisdiction of the courts located in [City / Court Venue].',
        ],
      },
    ],
  },
  {
    number: '03',
    slug: 'standard-contract',
    route: '/legal/standard-contract',
    eyebrow: 'LEGAL · 03',
    shortLabel: 'Standard Contract',
    title: 'Standard Partnership Agreement (Framework)',
    subline:
      'Transparency upfront. Every serious partnership operates on clear boundaries, mutual respect, and written terms.',
    lastUpdated: '[Month DD, YYYY]',
    disclaimerNote:
      'This is a public overview of our standard framework. Final binding agreements are customized and countersigned prior to engagement. Review with qualified legal counsel.',
    sections: [
      {
        number: '01',
        heading: 'Independent Relationship',
        summary: 'Lift Off Nexus operates as an independent firm, never an employee or disposable vendor.',
        paragraphs: [
          'Lift Off Nexus is engaged strictly as an independent strategic firm and commercial partner. Nothing in any partnership agreement establishes an employer-employee relationship, joint employment, or agency authority to bind the client without written approval.',
          'Engagements are selective and founded on peer-level executive alignment—never on-demand labor or ad-hoc task fulfillment.',
        ],
      },
      {
        number: '02',
        heading: 'Scope of Direction & Optional Execution Arm',
        summary: 'Clear separation between strategic direction and optional team-deployed modules 01–06; no uncompensated extra work.',
        paragraphs: [
          'Core advisory scope covers commercial strategy, planification, sales policy, and key partnership direction led directly by Yassine. Technical implementation—including optional Execution Arm modules 01 through 06—is scoped separately and deployed strictly by our dedicated team.',
          'Any deliverable, software layer, campaign, or operational build outside the signed Statement of Work requires a written scope addendum before work commences. There is no uncompensated scope creep.',
        ],
      },
      {
        number: '03',
        heading: 'Mutual Trust & Decision Authority',
        summary: 'Client steps back into the Artist seat; strategic calls require clear trust and timely feedback.',
        paragraphs: [
          'Effective direction requires clearly defined lanes: the client stays focused on product craft, delivery excellence, and vision (the Artist seat), while Lift Off Nexus leads commercial structure and decision sequencing.',
          'Both parties commit to transparent communication, timely approvals, and honest numbers. Withheld data, chronic delays, or unilateral reversals of agreed commercial policy pause active delivery timelines until alignment is restored.',
        ],
      },
      {
        number: '04',
        heading: 'Compensation & Fair Economics',
        summary: 'Retainer/advisory investment settled on schedule; zero free work, zero shifting commercial risk onto Lift Off Nexus or its team.',
        paragraphs: [
          'Advisory retainers, milestone fees, and optional Execution Arm deployments are invoiced and settled strictly on the written schedule specified in the final countersigned agreement.',
          'Lift Off Nexus does not perform speculative unpaid work, free audits, or commission-only engagements that transfer a client’s operational or execution risk onto our firm or our team members.',
        ],
      },
      {
        number: '05',
        heading: 'Intellectual Property & Frameworks',
        summary: 'Strategic frameworks, methodologies, and proprietary architectures remain protected.',
        paragraphs: [
          'Upon full settlement of applicable fees, clients receive ownership or full usage rights to agreed client-specific deliverables (such as custom brand positioning, campaign assets, or client-facing pages).',
          'Lift Off Nexus retains exclusive ownership of pre-existing methodologies, planning ledgers, sales policy frameworks, underlying templates, and proprietary strategic architectures reused across engagements.',
        ],
      },
      {
        number: '06',
        heading: 'Confidentiality & Non-Circumvention',
        summary: 'Mutual NDA protections for business data, partners, and execution team.',
        paragraphs: [
          'Both parties agree to hold non-public financial records, client lists, pricing structures, commercial plans, and internal correspondence in strict confidence during and following the engagement.',
          'Mutual non-circumvention protections apply to introduced strategic partners, commercial counterparties, and specialists within the Lift Off Nexus execution team—preventing direct side-stepping or unapproved poaching for a defined post-engagement period.',
        ],
      },
      {
        number: '07',
        heading: 'Termination & Notice',
        summary: 'Clean exit terms protecting both parties’ time and ongoing commitments.',
        paragraphs: [
          'Either party may conclude an ongoing partnership in writing according to the advance notice period defined in the final agreement (commonly 30 days following any initial commitment term).',
          'Upon termination, all fees earned for completed periods and active team commitments remain payable, confidential materials are protected or returned, and an orderly handoff closes out all active work cleanly.',
        ],
      },
    ],
    cta: {
      label: 'Request a Private Inquiry →',
      route: '/apply',
    },
  },
];
