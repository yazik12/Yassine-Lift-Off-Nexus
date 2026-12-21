import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateFinancePlan,
  findCaseStudyBySlug,
  findExecutionModuleBySlug,
  findLegalDocumentBySlug,
  getAdjacentCaseStudies,
  getAdjacentExecutionModules,
  getAdjacentLegalDocuments,
  getPaychecksPerYear,
  validatePrivateInquiry,
} from './planningLogic';
import { BRAND_NAME, CASE_STUDIES, EXECUTION_MODULES } from '../data/advisoryData';
import { LEGAL_DOCUMENTS } from '../data/legalData';
import { AURA_VIDEO_CREATIVES, findAuraAdCreative } from './auraAdScripts';
import {
  buildBeatTimeline,
  estimateBeatDurationsSec,
  findActiveBeatAtTime,
  formatClockSeconds,
  wrapSubtitleLines,
} from './auraAvatarPlayer';
import {
  encodeWavBuffer,
  parseWavBuffer,
  splitWavBufferByScripts,
} from './wavSplitter';
import {
  DEFAULT_ROBOTS_CONTENT,
  getSeoMetaForRoute,
  HOMEPAGE_KNOWS_ABOUT,
  PRINCIPAL_AUTHOR_NAME,
  SITE_URL,
} from './seo';

test('getPaychecksPerYear returns accurate annual counts', () => {
  assert.equal(getPaychecksPerYear('biweekly'), 26);
  assert.equal(getPaychecksPerYear('semimonthly'), 24);
  assert.equal(getPaychecksPerYear('monthly'), 12);
});

test('calculateFinancePlan computes consistent annual, monthly, quarterly tax, and paycheck allocations', () => {
  const result = calculateFinancePlan({
    annualGrossIncome: 240000,
    effectiveTaxRatePct: 25,
    fixedObligationsPct: 40,
    wealthReservePct: 30,
    paycheckFrequency: 'semimonthly',
  });

  assert.equal(result.annualTaxReserve, 60000);
  assert.equal(result.quarterlyTaxEstimate, 15000);
  assert.equal(result.annualNetSpendable, 180000);
  assert.equal(result.annualFixedObligations, 72000);
  assert.equal(result.annualWealthReserve, 54000);
  assert.equal(result.annualDiscretionary, 54000);
  assert.equal(result.discretionaryPct, 30);
});

test('calculateFinancePlan clamps extreme allocations so discretionary never turns negative', () => {
  const result = calculateFinancePlan({
    annualGrossIncome: 120000,
    effectiveTaxRatePct: 20,
    fixedObligationsPct: 70,
    wealthReservePct: 40,
    paycheckFrequency: 'biweekly',
  });

  assert.ok(result.annualDiscretionary >= 0);
  assert.equal(
    result.annualFixedObligations + result.annualWealthReserve + result.annualDiscretionary,
    result.annualNetSpendable
  );
});

test('validatePrivateInquiry catches missing fields and invalid email', () => {
  const emptyResult = validatePrivateInquiry({
    name: '',
    email: 'invalid',
    businessRole: '',
    buildNext: 'short',
  });

  assert.equal(emptyResult.isValid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.businessRole);
  assert.ok(emptyResult.errors.buildNext);
});

test('validatePrivateInquiry accepts valid 4-field private inquiry', () => {
  const valid = validatePrivateInquiry({
    name: 'Dr. Nadia Karim',
    email: 'nadia@auradental.example.com',
    businessRole: 'Founder, Aesthetic Dental Studio',
    buildNext: 'Structure our consultation pricing and commercial closing policy for Q2.',
  });

  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('findExecutionModuleBySlug locates all 6 execution modules under Lift Off Nexus', () => {
  assert.equal(BRAND_NAME, 'Lift Off Nexus');
  assert.equal(EXECUTION_MODULES.length, 6);
  const buyingModule = findExecutionModuleBySlug('ai-buying-assistant', EXECUTION_MODULES);
  assert.ok(buyingModule);
  assert.equal(buyingModule.number, '01');
  assert.equal(buyingModule.route, '/execution/ai-buying-assistant');

  const workflowModule = findExecutionModuleBySlug('team-workflow-platforms', EXECUTION_MODULES);
  assert.ok(workflowModule);
  assert.equal(workflowModule.number, '02');
  assert.equal(workflowModule.route, '/execution/team-workflow-platforms');

  const crmModule = findExecutionModuleBySlug('funnels-crm-automation', EXECUTION_MODULES);
  assert.ok(crmModule);
  assert.equal(crmModule.number, '03');
  assert.equal(crmModule.route, '/execution/funnels-crm-automation');

  assert.equal(findExecutionModuleBySlug('unknown-tier', EXECUTION_MODULES), undefined);
});

test('getAdjacentExecutionModules wraps circularly across execution arm modules 01-06', () => {
  const firstAdj = getAdjacentExecutionModules('ai-buying-assistant', EXECUTION_MODULES);
  assert.equal(firstAdj.previous?.number, '06');
  assert.equal(firstAdj.next?.number, '02');

  const lastAdj = getAdjacentExecutionModules('operational-team-systems', EXECUTION_MODULES);
  assert.equal(lastAdj.previous?.number, '05');
  assert.equal(lastAdj.next?.number, '01');
});

test('findLegalDocumentBySlug locates all 3 legal documents including 7-section Standard Contract', () => {
  assert.equal(LEGAL_DOCUMENTS.length, 3);

  const privacy = findLegalDocumentBySlug('privacy-policy', LEGAL_DOCUMENTS);
  assert.ok(privacy);
  assert.equal(privacy.eyebrow, 'LEGAL · 01');
  assert.equal(privacy.route, '/legal/privacy-policy');

  const terms = findLegalDocumentBySlug('terms-and-conditions', LEGAL_DOCUMENTS);
  assert.ok(terms);
  assert.equal(terms.eyebrow, 'LEGAL · 02');
  assert.equal(terms.route, '/legal/terms-and-conditions');

  const contract = findLegalDocumentBySlug('standard-contract', LEGAL_DOCUMENTS);
  assert.ok(contract);
  assert.equal(contract.eyebrow, 'LEGAL · 03');
  assert.equal(contract.route, '/legal/standard-contract');
  assert.equal(contract.sections.length, 7);
  assert.equal(contract.cta?.route, '/apply');
  assert.equal(contract.cta?.label, 'Request a Private Inquiry →');

  assert.equal(findLegalDocumentBySlug('unknown-doc', LEGAL_DOCUMENTS), undefined);
});

test('getAdjacentLegalDocuments wraps circularly across legal documents 01-03', () => {
  const firstAdj = getAdjacentLegalDocuments('privacy-policy', LEGAL_DOCUMENTS);
  assert.equal(firstAdj.previous?.number, '03');
  assert.equal(firstAdj.next?.number, '02');

  const lastAdj = getAdjacentLegalDocuments('standard-contract', LEGAL_DOCUMENTS);
  assert.equal(lastAdj.previous?.number, '02');
  assert.equal(lastAdj.next?.number, '01');
});

test('Ventures 01-05 resolve cleanly with real case studies in slots 02-04', () => {
  assert.equal(CASE_STUDIES.length, 5);
  assert.equal(findCaseStudyBySlug('aura-dental-collective', CASE_STUDIES)?.number, '01');
  assert.equal(findCaseStudyBySlug('accenture-song', CASE_STUDIES)?.number, '02');
  assert.equal(findCaseStudyBySlug('creativedrive', CASE_STUDIES)?.number, '03');
  assert.equal(
    findCaseStudyBySlug('green-zone-traffic-madrid', CASE_STUDIES)?.number,
    '04'
  );
  assert.equal(findCaseStudyBySlug('lift-off-finance-app', CASE_STUDIES)?.number, '05');

  const adj01 = getAdjacentCaseStudies('aura-dental-collective', CASE_STUDIES);
  assert.equal(adj01.previous, null);
  assert.equal(adj01.next?.slug, 'accenture-song');

  const adj04 = getAdjacentCaseStudies('green-zone-traffic-madrid', CASE_STUDIES);
  assert.equal(adj04.previous?.slug, 'creativedrive');
  assert.equal(adj04.next?.slug, 'lift-off-finance-app');

  const adj05 = getAdjacentCaseStudies('lift-off-finance-app', CASE_STUDIES);
  assert.equal(adj05.previous?.slug, 'green-zone-traffic-madrid');
  assert.equal(adj05.next?.slug, 'aura-dental-collective');
});

test('Ventures 02-04 contain zero prohibited UX jargon', () => {
  const banned = [
    /wireframe/i,
    /user persona/i,
    /\bpersonas?\b/i,
    /ui kit/i,
    /\bfigma\b/i,
    /usability testing/i,
    /ux design/i,
    /design sprint/i,
    /freelanc/i,
    /task-doer/i,
  ];

  const replaced = CASE_STUDIES.filter((c) => ['02', '03', '04'].includes(c.number));
  assert.equal(replaced.length, 3);
  for (const study of replaced) {
    const serialized = JSON.stringify(study);
    for (const pattern of banned) {
      assert.equal(
        pattern.test(serialized),
        false,
        `Venture ${study.number} (${study.slug}) matched banned term ${pattern}`
      );
    }
  }
});

test('Accenture Song defines visualLayout with curated PDF imagery and metrics', () => {
  const accenture = findCaseStudyBySlug('accenture-song', CASE_STUDIES);
  assert.ok(accenture?.visualLayout);
  assert.equal(accenture.visualLayout.galleryRowOne.length, 2);
  assert.equal(accenture.visualLayout.galleryRowTwo.length, 2);
  assert.equal(accenture.visualLayout.impactMetrics.length, 3);
  assert.ok(accenture.visualLayout.brandsStrip?.src.startsWith('/assets/aistudio/'));
  assert.ok(accenture.visualLayout.brandsStrip?.src.endsWith('.webp'));
});

test('AURA_VIDEO_CREATIVES defines smile and suites ads with 3 spoken script beats and valid imagery', () => {
  assert.equal(AURA_VIDEO_CREATIVES.length, 2);
  const smile = findAuraAdCreative('smile');
  const suites = findAuraAdCreative('suites');
  assert.ok(smile);
  assert.ok(suites);
  assert.equal(findAuraAdCreative('invalid'), undefined);
  assert.equal(smile.videoSrc, '/assets/aistudio/45345dr_295360b8.mp4');
  assert.equal(
    smile.posterSrc,
    '/assets/aistudio/Screenshot_2026-12-19_at_18.52.18_7e09350f.webp'
  );
  assert.equal(suites.videoSrc, undefined);

  const banned = [/wireframe/i, /\bpersonas?\b/i, /ui kit/i, /freelanc/i, /get rich quick/i];

  for (const ad of [smile, suites]) {
    assert.equal(ad.handle, '@drvictoriadds');
    assert.equal(ad.beats.length, 3);
    assert.deepEqual(
      ad.beats.map((b) => b.id),
      ['hook', 'proof', 'offer']
    );
    for (const beat of ad.beats) {
      assert.ok(beat.spokenScript.trim().length > 20);
      assert.ok(
        beat.sceneImageSrc.startsWith('/src/assets/images/') ||
          beat.sceneImageSrc.startsWith('/assets/aistudio/')
      );
    }
    const serialized = JSON.stringify(ad);
    for (const pattern of banned) {
      assert.equal(pattern.test(serialized), false);
    }
  }
});

test('auraAvatarPlayer timeline, beat lookup, clock formatting, and subtitle wrapping behave accurately', () => {
  const timeline = buildBeatTimeline([4.2, 8.8, 6.0]);
  assert.equal(timeline.length, 3);
  assert.equal(timeline[0].startSec, 0);
  assert.ok(Math.abs(timeline[1].startSec - 4.2) < 0.001);
  assert.ok(Math.abs(timeline[2].startSec - 13.0) < 0.001);
  assert.ok(Math.abs(timeline[2].endSec - 19.0) < 0.001);

  assert.equal(findActiveBeatAtTime(timeline, 0), 0);
  assert.equal(findActiveBeatAtTime(timeline, 3.5), 0);
  assert.equal(findActiveBeatAtTime(timeline, 4.5), 1);
  assert.equal(findActiveBeatAtTime(timeline, 15.2), 2);
  assert.equal(findActiveBeatAtTime(timeline, 99), 2);

  assert.equal(formatClockSeconds(0), '0:00');
  assert.equal(formatClockSeconds(4.9), '0:04');
  assert.equal(formatClockSeconds(65), '1:05');

  const lines = wrapSubtitleLines(
    'Inside Cosmetic Dental Studios you review your 3D smile architecture.',
    28
  );
  assert.ok(lines.length >= 2);
  for (const line of lines) {
    assert.ok(line.length <= 28);
  }
});

test('splitWavBufferByScripts splits a mono 16-bit WAV at silent pauses between 3 beats', () => {
  const sampleRate = 24000;
  const totalSamples = sampleRate * 3; // 3 seconds
  const pcm = Buffer.alloc(totalSamples * 2);

  // Fill active speech tone across 0..0.9s, 1.1..1.9s, 2.1..2.9s; silence around 1.0s and 2.0s
  for (let i = 0; i < totalSamples; i += 1) {
    const t = i / sampleRate;
    const inSilence = (t > 0.9 && t < 1.1) || (t > 1.9 && t < 2.1);
    const val = inSilence ? 0 : Math.round(Math.sin(2 * Math.PI * 440 * t) * 12000);
    pcm.writeInt16LE(val, i * 2);
  }

  const fullWav = encodeWavBuffer(pcm, sampleRate, 1, 16);
  const parts = splitWavBufferByScripts(fullWav, [
    'One two three four five',
    'One two three four five',
    'One two three four five',
  ]);

  assert.equal(parts.length, 3);
  const parsedParts = parts.map((buf) => parseWavBuffer(buf));
  const reconstructedPcmLength = parsedParts.reduce((acc, p) => acc + p.pcmData.length, 0);
  assert.equal(reconstructedPcmLength, pcm.length);

  for (const part of parsedParts) {
    assert.equal(part.sampleRate, sampleRate);
    assert.equal(part.numChannels, 1);
    assert.equal(part.bitsPerSample, 16);
    assert.ok(part.pcmData.length > sampleRate * 0.7 * 2);
  }
});

test('estimateBeatDurationsSec computes bounded positive durations scaled by word count', () => {
  const durations = estimateBeatDurationsSec([
    'Short hook.',
    'From Central Park South to Beverly Hills and Dubai, every flagship studio pairs architectural hospitality with pre-qualified demand.',
    'Explore Cosmetic Dental Studios online today.',
  ]);
  assert.equal(durations.length, 3);
  assert.equal(durations[0], 4.5);
  assert.ok(durations[1] > durations[2]);
  assert.ok(durations[2] >= 4.5);
});

test('getSeoMetaForRoute generates canonical, robots, and JSON-LD across all 6 public pages', () => {
  const home = getSeoMetaForRoute('/', CASE_STUDIES, EXECUTION_MODULES, LEGAL_DOCUMENTS);
  assert.equal(home.canonicalUrl, `${SITE_URL}/`);
  assert.equal(home.robots, DEFAULT_ROBOTS_CONTENT);
  assert.ok(home.title.toLowerCase().includes('fractional chief growth officer'));
  assert.ok(home.description.toLowerCase().includes('executive business growth consultant'));
  const homeGraph = (home.jsonLd['@graph'] as Array<Record<string, unknown>>) ?? [];
  assert.deepEqual(
    homeGraph.map((n) => n['@type']),
    ['Organization', 'Person', 'ProfessionalService']
  );
  const personNode = homeGraph.find((n) => n['@type'] === 'Person');
  assert.equal(personNode?.name, PRINCIPAL_AUTHOR_NAME);
  assert.deepEqual(personNode?.knowsAbout, [...HOMEPAGE_KNOWS_ABOUT]);

  const caseRoutes = [
    '/work/aura-dental-collective',
    '/work/accenture-song',
    '/work/creativedrive',
    '/work/green-zone-traffic-madrid',
  ];
  for (const route of caseRoutes) {
    const meta = getSeoMetaForRoute(route, CASE_STUDIES, EXECUTION_MODULES, LEGAL_DOCUMENTS);
    assert.equal(meta.canonicalUrl, `${SITE_URL}${route}`);
    assert.equal(meta.robots, DEFAULT_ROBOTS_CONTENT);
    const graph = (meta.jsonLd['@graph'] as Array<Record<string, unknown>>) ?? [];
    assert.deepEqual(
      graph.map((n) => n['@type']),
      ['CreativeWork', 'BreadcrumbList']
    );
    const workNode = graph[0] as Record<string, { name?: string }>;
    assert.equal(workNode.author?.name, 'Yassine Mesnaoui');
    assert.equal(workNode.publisher?.name, 'Lift Off Nexus');
  }

  const apply = getSeoMetaForRoute('/apply', CASE_STUDIES, EXECUTION_MODULES, LEGAL_DOCUMENTS);
  assert.equal(apply.canonicalUrl, `${SITE_URL}/apply`);
  assert.equal(apply.robots, DEFAULT_ROBOTS_CONTENT);
  const applyGraph = (apply.jsonLd['@graph'] as Array<Record<string, unknown>>) ?? [];
  assert.deepEqual(
    applyGraph.map((n) => n['@type']),
    ['ContactPage', 'Service']
  );

  const notFound = getSeoMetaForRoute('/unknown-route', CASE_STUDIES, EXECUTION_MODULES, LEGAL_DOCUMENTS);
  assert.equal(notFound.robots, 'noindex, follow');
});

test('static sitemap.xml, robots.txt, and llms.txt exist with required routes and AI crawler policies', () => {
  const rootDir = path.resolve(process.cwd());
  const sitemap = fs.readFileSync(path.join(rootDir, 'public/sitemap.xml'), 'utf8');
  const robots = fs.readFileSync(path.join(rootDir, 'public/robots.txt'), 'utf8');
  const llms = fs.readFileSync(path.join(rootDir, 'public/llms.txt'), 'utf8');

  const expectedUrls = [
    'https://liftoffnexus.com/',
    'https://liftoffnexus.com/apply',
    'https://liftoffnexus.com/work/aura-dental-collective',
    'https://liftoffnexus.com/work/accenture-song',
    'https://liftoffnexus.com/work/creativedrive',
    'https://liftoffnexus.com/work/green-zone-traffic-madrid',
  ];
  for (const url of expectedUrls) {
    assert.ok(sitemap.includes(`<loc>${url}</loc>`), `sitemap missing ${url}`);
    assert.ok(llms.includes(url), `llms.txt missing ${url}`);
  }
  assert.ok(sitemap.includes('<priority>1.0</priority>'));
  assert.ok(sitemap.includes('<priority>0.9</priority>'));
  assert.ok(sitemap.includes('<priority>0.8</priority>'));

  for (const bot of ['GPTBot', 'OAI-SearchBot', 'PerplexityBot', 'ClaudeBot', 'Google-Extended']) {
    assert.ok(robots.includes(`User-agent: ${bot}`), `robots.txt missing ${bot}`);
  }
  assert.ok(robots.includes('Sitemap: https://liftoffnexus.com/sitemap.xml'));

  assert.ok(llms.includes('Yassine Mesnaoui'));
  assert.ok(llms.includes('Accenture'));
  assert.ok(llms.includes('CreativeDrive'));
  assert.ok(llms.includes('Artist vs.'));
});


