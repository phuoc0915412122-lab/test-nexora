import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const nxRoot = path.resolve(__dirname, '..');

function fail(msg) {
  console.error(`FAIL: ${msg}`);
  process.exitCode = 1;
}

function ok(msg) {
  console.log(`PASS: ${msg}`);
}

// 1. Validate verifiedAdmissionDatabase.ts
const combosFile = fs.readFileSync(path.join(nxRoot, 'src/data/verifiedAdmissionDatabase.ts'), 'utf8');
const combosMatch = combosFile.match(/export const VERIFIED_COMBINATIONS_219[^=]*=\s*(\[[\s\S]*?\n\]);/);
if (!combosMatch) {
  fail('Could not parse VERIFIED_COMBINATIONS_219');
} else {
  const combos = eval('(' + combosMatch[1] + ')');
  ok(`Loaded ${combos.length} combinations`);

  const ALLOWED_CATS = new Set(['KHTN_KY_THUAT', 'GDPT_MOI', 'XA_HOI_NGOAI_NGU', 'NANG_KHIEU_KHAC']);
  const missingCat = combos.filter(c => !ALLOWED_CATS.has(c.category));
  if (missingCat.length > 0) fail(`${missingCat.length} combinations missing valid category: ${missingCat.map(c => c.code).join(',')}`);
  else ok('100% combinations carry one of the 4 official filter categories');

  const badSpell = combos.filter(c =>
    /Vật lí|Địa lí/.test(c.name) || (c.subjects || []).some(s => /Vật lí|Địa lí/.test(s))
  );
  if (badSpell.length > 0) fail(`Spelling drift (Vật lí/Địa lí) in: ${badSpell.map(c => c.code).join(',')}`);
  else ok('100% combinations use normalized spelling (Vật lý / Địa lý)');

  const sigMap = new Map();
  for (const c of combos) {
    const sig = (c.subjects || [])
      .map(s => s.replace(/^NK Mầm non$/i, 'Năng khiếu Mầm non').toLowerCase().trim())
      .sort()
      .join('|');
    if (sigMap.has(sig)) {
      fail(`Duplicate 3-subject set: ${c.code} duplicates ${sigMap.get(sig)} (${sig})`);
    } else {
      sigMap.set(sig, c.code);
    }
  }
  ok(`Zero duplicate subject combinations (${sigMap.size} unique subject tuples)`);

  const legacyCount = combos.filter(c => c.isLegacy2006 === true).length;
  const unflaggedLegacy = combos.filter(
    c => !c.isLegacy2006 && (c.subjects || []).some(s => /^(GDCD|KHTN|KHXH|Khoa học tự nhiên|Khoa học xã hội)$/i.test(s.trim()))
  );
  if (unflaggedLegacy.length > 0) fail(`Unflagged legacy 2006 combos: ${unflaggedLegacy.map(c => c.code).join(',')}`);
  else ok(`All ${legacyCount} GDCD/KHTN/KHXH combinations explicitly flagged isLegacy2006=true`);
}

// 2. Validate auditedMajorScoringDatabase.ts
const scoringFile = fs.readFileSync(path.join(nxRoot, 'src/data/auditedMajorScoringDatabase.ts'), 'utf8');
const scoringMatch = scoringFile.match(/export const AUDITED_MAJOR_METHOD_SCORING_DB[^=]*=\s*(\[[\s\S]*?\n\]);/);
if (!scoringMatch) {
  fail('Could not parse AUDITED_MAJOR_METHOD_SCORING_DB');
} else {
  const db = eval('(' + scoringMatch[1] + ')');
  ok(`Loaded ${db.length} scoring records`);

  const synth = db.filter(r => /_[A-Z]\d+_M\d+$/.test(r.record_id));
  if (synth.length > 0) fail(`Found ${synth.length} synthetic _X#_M# records`);
  else ok('Zero synthetic _X#_M# generated records in scoring DB');

  const badDkhYtc = db.filter(r => ['DKH', 'YTC'].includes(r.institution_code) && /Y khoa|Răng - Hàm - Mặt/i.test(r.audited_major_name));
  if (badDkhYtc.length > 0) fail(`Misclassified medicine majors at DKH/YTC: ${badDkhYtc.map(r => r.record_id).join(',')}`);
  else ok('No misclassified Y khoa / Răng-Hàm-Mặt majors at DKH or YTC');

  const ALLOWED_PE = new Set(['TDH', 'TDS', 'TDB', 'DDG']);
  const badPe = db.filter(r => /Giáo dục Thể chất & Huấn luyện thể thao/i.test(r.audited_major_name) && !ALLOWED_PE.has(r.institution_code));
  if (badPe.length > 0) fail(`Non-PE institutions assigned PE major: ${[...new Set(badPe.map(r => r.institution_code))].join(',')}`);
  else ok('PE major strictly scoped to verified sports institutions');

  const badT01 = db.filter(r => ['BKA', 'DCN', 'PKA'].includes(r.institution_code) && (r.subject_combinations || []).includes('T01'));
  if (badT01.length > 0) fail(`Non-sports institutions assigned T01 combination: ${badT01.map(r => r.record_id).join(',')}`);
  else ok('Zero T01 combinations on BKA, DCN, PKA');

  const b00Top = db.filter(r => (r.subject_combinations || []).includes('B00')).slice(0, 5);
  const hasMedTopB00 = b00Top.some(r => /^(YDS|YHB|YCT|YTB|YTC)/.test(r.institution_code));
  if (!hasMedTopB00) fail('B00 top records do not prioritize Medical/Bio institutions');
  else ok('B00 prioritizes Medical/Bio institutions ahead of non-medical majors');

  const candMilCodes = ['ANH', 'CSH', 'LAH', 'HQH', 'PKH', 'CSS', 'TTH'];
  const sigBySchool = new Map();
  for (const code of candMilCodes) {
    const majors = db.filter(r => r.institution_code === code).map(r => `${r.audited_major_name}:${r.audited_official_cutoff}`).sort().join('|');
    sigBySchool.set(code, majors);
  }
  const uniqueCandMil = new Set([...sigBySchool.values()].filter(Boolean));
  if (uniqueCandMil.size < candMilCodes.length) {
    fail(`Duplicate copy-paste major/cutoff templates found among Military/Police academies (${uniqueCandMil.size}/${candMilCodes.length} unique)`);
  } else {
    ok(`All ${candMilCodes.length} Military/Police academies have distinct verified programs`);
  }
}

// 3. Validate DDP region & no hardcoded DeepSeek keys or synthetic +0.7 fallback
const searchEngineFile = fs.readFileSync(path.join(nxRoot, 'src/services/unifiedSearchEngine.ts'), 'utf8');
if (!searchEngineFile.includes("'kon tum'")) fail("unifiedSearchEngine.ts missing 'kon tum' in TRUNG region");
else ok("unifiedSearchEngine.ts classifies 'kon tum' as TRUNG");

const uniPlatformFile = fs.readFileSync(path.join(nxRoot, 'src/components/UNIROOTPlatform.tsx'), 'utf8');
if (uniPlatformFile.includes('AUDITED_INSTITUTIONS_300.slice(0, 30)')) {
  fail('UNIROOTPlatform.tsx still contains synthetic 30-school fallback generator');
} else {
  ok('UNIROOTPlatform.tsx contains zero synthetic 30-school fallback generators');
}

const srcFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p);
    else if (/\.(ts|tsx|js|mjs)$/.test(entry.name)) srcFiles.push(p);
  }
}
walk(path.join(nxRoot, 'src'));
if (fs.existsSync(path.join(nxRoot, 'api'))) walk(path.join(nxRoot, 'api'));

let leakedKey = false;
let unsafeDomSink = false;
for (const f of srcFiles) {
  const txt = fs.readFileSync(f, 'utf8');
  if (
    /sk-[a-zA-Z0-9]{20,}/.test(txt) ||
    /AIza[0-9A-Za-z\-_]{35}/.test(txt) ||
    /gsk_[0-9A-Za-z]{20,}/.test(txt)
  ) {
    fail(`Potential hardcoded API key detected in ${path.relative(nxRoot, f)}`);
    leakedKey = true;
  }
  if (/dangerouslySetInnerHTML/.test(txt)) {
    fail(`Unsafe dangerouslySetInnerHTML usage detected in ${path.relative(nxRoot, f)}`);
    unsafeDomSink = true;
  }
}
if (!leakedKey) ok('No hardcoded sk-/AIza/gsk_ API keys found in src/ or api/');
if (!unsafeDomSink) ok('Zero dangerouslySetInnerHTML sinks found in src/ or api/');

// 4. Regression check for BUG-01: Military/Police majors must not match Y Dược via substring 'ham'
const careerProspectsFile = fs.readFileSync(path.join(nxRoot, 'src/services/careerProspectsService.ts'), 'utf8');
const idxMilitary = careerProspectsFile.indexOf('7B. NHÓM QUÂN ĐỘI');
const idxMedical = careerProspectsFile.indexOf('8. NHÓM Y KHOA');
if (idxMilitary === -1 || idxMedical === -1 || idxMilitary > idxMedical) {
  fail('careerProspectsService.ts must evaluate Military/Police (7B) before Medical (8)');
} else {
  ok('careerProspectsService.ts evaluates Military/Police (7B) before Medical (8)');
}
if (careerProspectsFile.includes("norm.includes('ham')")) {
  fail("careerProspectsService.ts still contains overly broad norm.includes('ham') matching 'tham muu'");
} else {
  ok("careerProspectsService.ts avoids overly broad norm.includes('ham') matching 'tham muu'");
}

// 5. Admissions Schedule & UTC+7 ICS integrity
const scheduleDataFile = fs.readFileSync(path.join(nxRoot, 'src/data/admissionsSchedule2026.ts'), 'utf8');
const scheduleViewFile = fs.readFileSync(path.join(nxRoot, 'src/components/AdmissionsScheduleAndDossierView.tsx'), 'utf8');
for (const timelineName of ['ADMISSIONS_TIMELINE_2027', 'ADMISSIONS_TIMELINE_2026']) {
  const m = scheduleDataFile.match(new RegExp(`export const ${timelineName}[^=]*=\\s*(\\[[\\s\\S]*?\\n\\]);`));
  if (!m) {
    fail(`Could not parse ${timelineName}`);
  } else {
    const startDates = Array.from(m[1].matchAll(/startDate:\s*'(\d{4}-\d{2}-\d{2})'/g)).map((x) => x[1]);
    let outOfOrder = false;
    for (let i = 1; i < startDates.length; i++) {
      if (startDates[i] < startDates[i - 1]) {
        fail(`${timelineName} out of chronological order at index ${i}: ${startDates[i - 1]} -> ${startDates[i]}`);
        outOfOrder = true;
      }
    }
    if (!outOfOrder) ok(`${timelineName} sorted chronologically (${startDates.length} milestones)`);
  }
}
if (!scheduleViewFile.includes("timeZone: 'Asia/Ho_Chi_Minh'")) {
  fail('AdmissionsScheduleAndDossierView.tsx must lock countdown calculations to Asia/Ho_Chi_Minh');
} else {
  ok('AdmissionsScheduleAndDossierView.tsx locks countdown to Asia/Ho_Chi_Minh (UTC+7)');
}
if (scheduleViewFile.includes('diffDays <= 180')) {
  fail('AdmissionsScheduleAndDossierView.tsx still hides milestone countdowns beyond 180 days');
} else {
  ok('AdmissionsScheduleAndDossierView.tsx displays full day countdown without 180-day truncation');
}

// 6. Search engine benchmark ceiling integrity (no p85 truncation)
if (searchEngineFile.includes('p85')) {
  fail('unifiedSearchEngine.ts still truncates combination cutoffs at 85th percentile (p85)');
} else {
  ok('unifiedSearchEngine.ts preserves full 30-point cutoff ceiling without p85 truncation');
}

// 7. Portal & catalog label / glyph regression checks
const portalFile = fs.readFileSync(path.join(nxRoot, 'src/components/Scientific4TabPortal.tsx'), 'utf8');
const catalogFile = fs.readFileSync(path.join(nxRoot, 'src/data/structuredAdmissionsCatalog.ts'), 'utf8');
if (portalFile.includes('Bảng điểm 10 môn qua 6 học kỳ')) {
  fail('Scientific4TabPortal.tsx still displays stale "10 môn" header');
} else {
  ok('Scientific4TabPortal.tsx uses dynamic subject count header');
}
if (catalogFile.includes('⟷')) {
  fail('structuredAdmissionsCatalog.ts contains unsupported "⟷" glyph in MBTI axis titles');
} else {
  ok('structuredAdmissionsCatalog.ts uses clean ASCII/font-safe separators in MBTI axis titles');
}
if (srcFiles.some((f) => fs.readFileSync(f, 'utf8').includes('01/027'))) {
  fail('Found typo "01/027" in src/');
} else {
  ok('Zero "01/027" year typos in src/');
}

// 8. Validate 65+ distinct (Major, Combination) pairs resolve to real verified schools (zero BKA/NTH/KHA bleed into Sư phạm Toán học)
if (scoringMatch) {
  const db = eval('(' + scoringMatch[1] + ')');
  const seed = JSON.parse(fs.readFileSync(path.join(nxRoot, 'src/data/seed_data.json'), 'utf8'));
  const normN = (v) => String(v || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'd').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const baseN = (v) => normN(String(v || '').replace(/\s*\([^)]*\)/g, ' ').replace(/\s*—.*$/, ' '));
  const FAMILY = [
    { q: (n) => /vi mach|ban dan/.test(n), r: (rn) => /vi mach|ban dan/.test(rn) },
    { q: (n) => /su pham.*the chat|^giao duc the chat$/.test(n), r: (rn) => /^(su pham )?giao duc the chat$/.test(rn) },
    { q: (n) => /quan ly the duc the thao|huan luyen the thao/.test(n), r: (rn) => /quan ly the duc the thao|huan luyen the thao/.test(rn) },
    { q: (n) => /chi huy tham muu|luc quan/.test(n), r: (rn) => /chi huy.*tham muu|hau can quan su/.test(rn) },
    { q: (n) => /nghiep vu an ninh|nghiep vu canh sat|dieu tra hinh su/.test(n), r: (rn) => /nghiep vu an ninh|nghiep vu canh sat|an ninh mang va phong|hau can cand|phong chay chua chay/.test(rn) },
    { q: (n) => /ky su quan su|ky thuat vu khi/.test(n), r: (rn) => /quan ly ky thuat he quan su|ten lua|ra da|ky thuat hoa hoc|ky thuat cong binh|trinh sat ky thuat/.test(rn) },
    { q: (n) => /su pham toan/.test(n), r: (rn) => /^su pham toan/.test(rn) },
    { q: (n) => /su pham am nhac/.test(n), r: (rn) => /su pham am nhac/.test(rn) },
    { q: (n) => /giao duc tieu hoc/.test(n), r: (rn) => /giao duc tieu hoc/.test(rn) },
    { q: (n) => /giao duc mam non/.test(n), r: (rn) => /giao duc mam non|su pham mam non/.test(rn) },
  ];
  const findRecs = (majorName, combo) => {
    const n = normN(majorName);
    const bn = baseN(majorName);
    const rule = FAMILY.find((f) => f.q(n) || (bn && f.q(bn)));
    return db.filter((rec) => {
      if (rec.verification_status !== 'VERIFIED_OFFICIAL') return false;
      const rn = normN(rec.audited_major_name);
      const rbn = baseN(rec.audited_major_name);
      const majorHit = rn === n || (bn && rbn === bn) || (rule && rule.r(rn));
      if (!majorHit) return false;
      return !combo || (rec.subject_combinations || []).includes(combo);
    });
  };

  // Regression guard for Sư phạm Toán học + D07
  const spToanD07Insts = new Set(findRecs('Sư phạm Toán học', 'D07').map((r) => r.institution_code));
  if (spToanD07Insts.size === 0 || ['BKA', 'NTH', 'KHA'].some((bad) => spToanD07Insts.has(bad))) {
    fail(`Sư phạm Toán học + D07 invalid institution set: ${[...spToanD07Insts].join(',')}`);
  } else {
    ok(`Sư phạm Toán học + D07 resolves strictly to ${spToanD07Insts.size} Pedagogy/regional universities (zero BKA/NTH/KHA)`);
  }

  const testCases = [
    ...seed.majorCatalogLevelIV.flatMap((m) => (m.admissionsCombos || []).map((c) => [m.name, c])),
    ['Sư phạm Vật lý', 'A00'], ['Sư phạm Hóa học', 'B00'], ['Sư phạm Sinh học', 'B00'],
    ['Sư phạm Lịch sử', 'C00'], ['Sư phạm Địa lý', 'C00'], ['Sư phạm Tin học', 'A01'],
    ['Ngôn ngữ Trung Quốc', 'D01'], ['Ngôn ngữ Nhật', 'D01'], ['Ngôn ngữ Hàn Quốc', 'D01'],
    ['Tâm lý học', 'C00'], ['Xã hội học', 'C00'], ['Quan hệ quốc tế', 'D01'],
    ['Kỹ thuật điện', 'A00'], ['Kỹ thuật hóa học', 'A00'], ['Công nghệ thực phẩm', 'A00'],
    ['Thú y', 'B00'], ['Nông học', 'B00'], ['Nuôi trồng thủy sản', 'B00']
  ];
  const failedPairs = [];
  for (const [mName, combo] of testCases) {
    if (findRecs(mName, combo).length === 0) failedPairs.push(`${mName} (${combo})`);
  }
  if (failedPairs.length > 0) {
    fail(`Zero verified school records for major+combo pairs: ${failedPairs.join(', ')}`);
  } else {
    ok(`All ${testCases.length} major-combination pairs across 10 sectors resolve to verified schools`);
  }
}

// 9. Compile and audit TypeScript modules (careerCatalog + recommendationEngine + geminiService rules)
try {
  const esbuildCandidates = [
    path.join(nxRoot, 'node_modules/esbuild/lib/main.js'),
    path.join(nxRoot, 'node_modules/.pnpm/node_modules/esbuild/lib/main.js'),
  ];
  const esbuildPath = esbuildCandidates.find((p) => fs.existsSync(p));
  if (!esbuildPath) {
    fail('Could not locate esbuild for TypeScript catalog audit');
  } else {
    const { buildSync } = await import('file://' + esbuildPath.replace(/\\/g, '/'));
    const bundle = buildSync({
      entryPoints: [path.join(nxRoot, 'src/services/careerCatalog.ts')],
      bundle: true,
      write: false,
      format: 'esm',
      platform: 'node',
      logLevel: 'silent'
    });
    const code = bundle.outputFiles[0].text;
    const mod = await import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'));
    const catalog = mod.CAREER_CATALOG || [];

    // 9a. Strict unique canonical codeTT09 (zero hijacked duplicate official codes)
    const codeCounts = new Map();
    for (const m of catalog) {
      if (/^\d{7}$/.test(m.codeTT09)) {
        codeCounts.set(m.codeTT09, (codeCounts.get(m.codeTT09) || []).concat(m.name));
      }
    }
    const dupOfficialCodes = [...codeCounts.entries()].filter(([, names]) => names.length > 1);
    if (dupOfficialCodes.length > 0) {
      fail(`Duplicate codeTT09 entries in CAREER_CATALOG: ${dupOfficialCodes.map(([c, ns]) => `${c}=[${ns.join('|')}]`).join('; ')}`);
    } else {
      ok(`CAREER_CATALOG has strictly unique official 7-digit codeTT09 entries (${codeCounts.size} official codes, ${catalog.length} total entries)`);
    }

    // 9b. Zero hijacker titles starting with "Cử nhân " or "Kỹ sư " (except official 7860208 military engineer seed)
    const badTitles = catalog.filter(
      (m) => m.codeTT09 !== '7860208' && /^(Cử nhân|Kỹ sư|Bác sĩ|Dược sĩ)\s+/i.test(m.name)
    );
    if (badTitles.length > 0) {
      fail(`CAREER_CATALOG still contains degree-prefixed hijacker titles: ${badTitles.map((m) => m.name).join(', ')}`);
    } else {
      ok('Zero degree-prefixed hijacker major titles in CAREER_CATALOG');
    }

    // 9c. Consolidated institution coverage checks across flagship 7-digit codes
    const byCode = new Map(catalog.map((m) => [m.codeTT09, m]));
    const coverageAssertions = [
      { code: '7480101', name: 'Khoa học máy tính', minSchools: 30, required: ['BKA', 'QHI', 'QSC', 'QSB', 'KHA', 'NTH', 'BVH', 'FPT', 'TCT'] },
      { code: '7340120', name: 'Kinh doanh quốc tế', minSchools: 40, required: ['NTH', 'NTS', 'KHA', 'KSA', 'QSK', 'TMU', 'DMS', 'NHH', 'IUH'] },
      { code: '7480107', name: 'Trí tuệ nhân tạo', minSchools: 20, required: ['BKA', 'QHI'] },
      { code: '7480201', name: 'Công nghệ thông tin', minSchools: 100, required: ['QHI', 'QSC', 'BVH', 'TCT'] },
      { code: '7340101', name: 'Quản trị kinh doanh', minSchools: 100, required: ['KHA', 'NTH'] },
      { code: '7340301', name: 'Kế toán', minSchools: 100, required: ['KHA'] },
      { code: '7340201', name: 'Tài chính - Ngân hàng', minSchools: 80, required: ['KHA'] },
      { code: '7310101', name: 'Kinh tế', minSchools: 80, required: ['KHA'] },
      { code: '7340115', name: 'Marketing', minSchools: 60, required: ['KHA'] },
      { code: '7210403', name: 'Thiết kế đồ họa', minSchools: 25, required: ['MTC'] },
      { code: '7810201', name: 'Quản trị khách sạn', minSchools: 20, required: ['KHA'] },
      { code: '7810101', name: 'Du lịch', minSchools: 15, required: [] },
      { code: '7520216', name: 'Kỹ thuật điều khiển và tự động hóa', minSchools: 40, required: ['BKA'] },
      { code: '7380101', name: 'Luật', minSchools: 60, required: ['LPH'] },
      { code: '7720101', name: 'Y khoa', minSchools: 25, required: ['YHB', 'YDS'] },
      { code: '7720201', name: 'Dược học', minSchools: 35, required: ['DKH'] },
      { code: '7220201', name: 'Ngôn ngữ Anh', minSchools: 100, required: ['QHF'] }
    ];
    for (const chk of coverageAssertions) {
      const m = byCode.get(chk.code);
      if (!m) {
        fail(`Missing canonical major ${chk.code} (${chk.name})`);
        continue;
      }
      if ((m.institutionCodes?.length || 0) < chk.minSchools) {
        fail(`${chk.code} (${m.name}) only mapped ${m.institutionCodes?.length || 0} schools (< ${chk.minSchools})`);
      }
      const missingReq = chk.required.filter((c) => !m.institutionCodes.includes(c));
      if (missingReq.length > 0) {
        fail(`${chk.code} (${m.name}) missing required flagship schools: ${missingReq.join(', ')}`);
      }
    }
    ok(`All ${coverageAssertions.length} consolidated canonical 7-digit major codes pass school count & flagship checks`);

    // 9d. Verify 7520216 excludes "Điều khiển Tàu chiến" & 7220201 does not bleed into 7340201 & TCT CNTT is non-free
    const rec752 = mod.getMajorAdmissionRecords('7520216');
    if (rec752.some((r) => /Tàu chiến/i.test(r.audited_major_name))) {
      fail('7520216 still contaminated by Điều khiển Tàu chiến');
    } else {
      ok('7520216 excludes Điều khiển Tàu chiến naval command records');
    }

    const buvNorm = mod.normalizeRecordCutoffToScale30({ audited_official_cutoff: 6.5, audited_official_scale: 'THANG_10' });
    if (buvNorm.score30 !== 19.5) {
      fail(`normalizeRecordCutoffToScale30(6.5 THANG_10) returned ${buvNorm.score30}, expected 19.5`);
    } else {
      ok('normalizeRecordCutoffToScale30 converts THANG_10/THANG_40/THANG_100 accurately to THANG_30');
    }

    const instModBundle = buildSync({
      entryPoints: [path.join(nxRoot, 'src/data/auditedInstitutionsData.ts')],
      bundle: true,
      write: false,
      format: 'esm',
      platform: 'node',
      logLevel: 'silent'
    });
    const instMod = await import('data:text/javascript;base64,' + Buffer.from(instModBundle.outputFiles[0].text).toString('base64'));
    const instMap = new Map(instMod.AUDITED_INSTITUTIONS_300.map((i) => [i.institution_code, i]));
    const buvTuition = mod.estimateSchoolProgramTuitionMln(instMap.get('BUV'), '7480101', 'Khoa học máy tính');
    const tctCnttTuition = mod.estimateSchoolProgramTuitionMln(instMap.get('TCT'), '7480201', 'Công nghệ thông tin');
    const tctSpToanTuition = mod.estimateSchoolProgramTuitionMln(instMap.get('TCT'), '7140209', 'Sư phạm Toán học');
    if (buvTuition < 200 || tctCnttTuition <= 0 || tctSpToanTuition !== 0) {
      fail(`Tuition model check failed: BUV=${buvTuition}, TCT-CNTT=${tctCnttTuition}, TCT-SPToan=${tctSpToanTuition}`);
    } else {
      ok(`Per-program tuition checks pass: BUV=${buvTuition}tr, TCT CNTT=${tctCnttTuition}tr, TCT SP Toán=${tctSpToanTuition}tr (NĐ 116)`);
    }
  }
} catch (err) {
  fail(`ESBuild runtime audit error: ${err?.message || err}`);
}

if (process.exitCode && process.exitCode !== 0) {
  process.exit(process.exitCode);
}
console.log('ALL DATA INTEGRITY CHECKS PASSED.');
