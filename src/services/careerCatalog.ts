import seedData from '../data/seed_data.json';
import official2026ProgramEvidenceData from '../data/official2026ProgramEvidence.json';
import { AUDITED_INSTITUTIONS_300 } from '../data/auditedInstitutionsData';
import { AUDITED_MAJOR_METHOD_SCORING_DB } from '../data/auditedMajorScoringDatabase';
import type { Institution, MajorMethodScoringRecord } from '../data/admissionsAuditedEngine';
import { MAJORS_DATA } from '../data/mockData';
import { resolveAuditedCareerProspects } from './careerProspectsService';

export interface CareerCatalogEntry {
  id: string;
  codeTT09: string;
  codeTT74?: string;
  isOfficialCode: boolean;
  name: string;
  sector: string;
  admissionsCombos: string[];
  targetJobs: string[];
  institutionCodes: string[];
  programCount: number;
  admissionRecordCount: number;
}

export interface CareerProgramEntry {
  id: string;
  majorCode: string;
  name: string;
  sector: string;
  admissionsCombos: string[];
  institutionCode: string;
  institutionName: string;
  programId: string;
  verifiedYear?: number;
  city?: string;
  region?: string;
  sourceTitle?: string;
  sourceUrls?: string[];
}

interface SeedMajor {
  codeTT09: string;
  codeTT74?: string;
  name: string;
  sector?: string;
  admissionsCombos?: string[];
  targetJobs?: string[];
}

const normalizeName = (value: string): string => value
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/đ/g, 'd')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, ' ')
  .trim();

const slugify = (value: string): string => normalizeName(value)
  .replace(/\s+/g, '-')
  .replace(/^-|-$/g, '');

function resolveStandard7DigitMajorCode(majorName: string, sector?: string): string {
  const n = normalizeName(majorName);
  const directRules: Array<[string[], string]> = [
    [['tri tue nhan tao'], '7480107'],
    [['khoa hoc du lieu'], '7480109'],
    [['an toan thong tin', 'an ninh mang'], '7480202'],
    [['khoa hoc may tinh'], '7480101'],
    [['ky thuat phan mem'], '7480103'],
    [['he thong thong tin'], '7480104'],
    [['ky thuat may tinh'], '7480106'],
    [['mang may tinh', 'truyen thong du lieu'], '7480102'],
    [['cong nghe thong tin'], '7480201'],
    [['vi mach', 'ban dan'], '7520218'],
    [['co dien tu'], '7520114'],
    [['tu dong hoa', 'dieu khien'], '7520216'],
    [['cong nghe ky thuat o to', 'ky thuat o to'], '7520130'],
    [['kien truc'], '7580101'],
    [['logistics', 'chuoi cung ung'], '7510605'],
    [['fintech', 'cong nghe tai chinh'], '7340205'],
    [['kiem toan'], '7340302'],
    [['ke toan'], '7340301'],
    [['tai chinh ngan hang'], '7340201'],
    [['kinh doanh quoc te'], '7340120'],
    [['thuong mai dien tu'], '7340122'],
    [['quan tri kinh doanh'], '7340101'],
    [['marketing'], '7340115'],
    [['quan tri khach san'], '7810201'],
    [['quan tri dich vu du lich'], '7810103'],
    [['du lich'], '7810101'],
    [['kinh te'], '7310101'],
    [['quan he quoc te'], '7310206'],
    [['truyen thong da phuong tien'], '7320104'],
    [['bao chi'], '7320101'],
    [['quan he cong chung'], '7320108'],
    [['luat kinh te'], '7380107'],
    [['luat quoc te'], '7380108'],
    [['luat'], '7380101'],
    [['y khoa', 'bac si da khoa'], '7720101'],
    [['rang ham mat'], '7720501'],
    [['duoc hoc'], '7720201'],
    [['dieu duong'], '7720301'],
    [['dinh duong'], '7720401'],
    [['y te cong cong'], '7720701'],
    [['su pham toan'], '7140209'],
    [['su pham ngu van'], '7140217'],
    [['su pham tieng anh'], '7140231'],
    [['su pham tin hoc'], '7140210'],
    [['giao duc tieu hoc'], '7140202'],
    [['giao duc mam non'], '7140201'],
    [['ngon ngu anh'], '7220201'],
    [['ngon ngu trung'], '7220204'],
    [['ngon ngu nhat'], '7220209'],
    [['ngon ngu han'], '7220210'],
    [['thiet ke do hoa'], '7210403'],
    [['tam ly hoc'], '7310401'],
    [['xay dung dang', 'chinh quyen'], '7310202'],
    [['bac si quan y', 'y sy quan y'], '7720101'],
    [['chi huy tham muu', 'luc quan'], '7860201'],
    [['nghiep vu an ninh', 'nghiep vu canh sat'], '7860101'],
    [['dieu tra hinh su'], '7860104'],
    [['ky su quan su', 'ky thuat vu khi'], '7860208'],
    [['thu y'], '7640101'],
    [['nuoi trong thuy san'], '7620301'],
    [['lam nghiep'], '7620201'],
    [['nong hoc', 'khoa hoc cay trong'], '7620109'],
    [['chan nuoi'], '7620105'],
    [['cong nghe thuc pham'], '7540101'],
    [['cong nghe sinh hoc'], '7420201'],
    [['xay dung'], '7580201'],
    [['moi truong'], '7850101'],
  ];
  for (const [kws, code] of directRules) {
    if (kws.some((kw) => n.includes(kw))) return code;
  }
  return '';
}

const baseNormalizeName = (value: string): string => normalizeName(
  String(value || '').replace(/\s*\([^)]*\)/g, ' ').replace(/\s*—.*$/, ' ')
);

const MAJOR_FAMILY_MATCHERS: Array<{
  matchesQuery: (n: string) => boolean;
  matchesRecord: (rn: string) => boolean;
}> = [
  { matchesQuery: (n) => /vi mach|ban dan/.test(n), matchesRecord: (rn) => /vi mach|ban dan/.test(rn) },
  { matchesQuery: (n) => /su pham.*the chat|^giao duc the chat$/.test(n), matchesRecord: (rn) => /^(su pham )?giao duc the chat$/.test(rn) },
  { matchesQuery: (n) => /quan ly the duc the thao|huan luyen the thao/.test(n), matchesRecord: (rn) => /quan ly the duc the thao|huan luyen the thao/.test(rn) },
  { matchesQuery: (n) => /chi huy tham muu|luc quan/.test(n), matchesRecord: (rn) => /chi huy.*tham muu|hau can quan su/.test(rn) },
  { matchesQuery: (n) => /nghiep vu an ninh|nghiep vu canh sat|dieu tra hinh su/.test(n), matchesRecord: (rn) => /nghiep vu an ninh|nghiep vu canh sat|an ninh mang va phong|hau can cand|phong chay chua chay/.test(rn) },
  { matchesQuery: (n) => /ky su quan su|ky thuat vu khi/.test(n), matchesRecord: (rn) => /quan ly ky thuat he quan su|ten lua|ra da|ky thuat hoa hoc|ky thuat cong binh|trinh sat ky thuat/.test(rn) },
  { matchesQuery: (n) => /su pham toan/.test(n), matchesRecord: (rn) => /^su pham toan/.test(rn) },
  { matchesQuery: (n) => /su pham tin/.test(n), matchesRecord: (rn) => /^su pham tin/.test(rn) },
  { matchesQuery: (n) => /su pham tieng anh|su pham anh/.test(n), matchesRecord: (rn) => /^su pham (tieng )?anh/.test(rn) },
  { matchesQuery: (n) => /su pham ngu van|su pham van/.test(n), matchesRecord: (rn) => /^su pham (ngu )?van/.test(rn) },
  { matchesQuery: (n) => /su pham vat ly|su pham ly/.test(n), matchesRecord: (rn) => /^su pham (vat )?ly/.test(rn) },
  { matchesQuery: (n) => /su pham hoa/.test(n), matchesRecord: (rn) => /^su pham hoa/.test(rn) },
  { matchesQuery: (n) => /su pham sinh/.test(n), matchesRecord: (rn) => /^su pham sinh/.test(rn) },
  { matchesQuery: (n) => /su pham lich su|su pham su/.test(n), matchesRecord: (rn) => /^su pham (lich )?su/.test(rn) },
  { matchesQuery: (n) => /su pham dia/.test(n), matchesRecord: (rn) => /^su pham dia/.test(rn) },
  { matchesQuery: (n) => /su pham am nhac/.test(n), matchesRecord: (rn) => /su pham am nhac/.test(rn) },
  { matchesQuery: (n) => /su pham my thuat/.test(n), matchesRecord: (rn) => /su pham my thuat/.test(rn) },
  { matchesQuery: (n) => /giao duc tieu hoc/.test(n), matchesRecord: (rn) => /giao duc tieu hoc/.test(rn) },
  { matchesQuery: (n) => /giao duc mam non|su pham mam non/.test(n), matchesRecord: (rn) => /giao duc mam non|su pham mam non/.test(rn) },
  { matchesQuery: (n) => /thanh nhac|bieu dien am nhac/.test(n), matchesRecord: (rn) => /thanh nhac|am nhac|nhac cu|piano/.test(rn) && !/su pham/.test(rn) },
  { matchesQuery: (n) => /dien vien|san khau|dien anh|dao dien|bien dao mua/.test(n), matchesRecord: (rn) => /dien vien|san khau|dien anh|dao dien|mua|quay phim/.test(rn) },
];

const seedMajors = ((seedData as any).majorCatalogLevelIV || []) as SeedMajor[];
const institutionsByCode = new Map<string, Institution>(
  AUDITED_INSTITUTIONS_300.map((institution) => [institution.institution_code, institution])
);
const admissionsByMajor = new Map<string, MajorMethodScoringRecord[]>();
const admissionsByBaseMajor = new Map<string, MajorMethodScoringRecord[]>();
const indexedDbRecords: Array<{ rec: MajorMethodScoringRecord; norm: string; baseNorm: string }> = [];

for (const record of AUDITED_MAJOR_METHOD_SCORING_DB) {
  const nameKey = normalizeName(record.audited_major_name);
  const baseKey = baseNormalizeName(record.audited_major_name);
  const records = admissionsByMajor.get(nameKey) || [];
  records.push(record);
  admissionsByMajor.set(nameKey, records);

  if (baseKey) {
    const baseRecords = admissionsByBaseMajor.get(baseKey) || [];
    baseRecords.push(record);
    admissionsByBaseMajor.set(baseKey, baseRecords);
  }
  indexedDbRecords.push({ rec: record, norm: nameKey, baseNorm: baseKey });
}

function getMatchedDbRecords(majorName: string): MajorMethodScoringRecord[] {
  const n = normalizeName(majorName);
  const bn = baseNormalizeName(majorName);
  if (!n && !bn) return [];

  const matched = new Map<string, MajorMethodScoringRecord>();
  for (const r of admissionsByMajor.get(n) || []) {
    matched.set(r.record_id, r);
  }
  for (const r of admissionsByBaseMajor.get(bn) || []) {
    matched.set(r.record_id, r);
  }
  const familyRule = MAJOR_FAMILY_MATCHERS.find((f) => f.matchesQuery(n) || (bn && f.matchesQuery(bn)));
  if (familyRule) {
    for (const item of indexedDbRecords) {
      if (familyRule.matchesRecord(item.norm)) {
        matched.set(item.rec.record_id, item.rec);
      }
    }
  }
  return [...matched.values()];
}

const catalogByName = new Map<string, CareerCatalogEntry>();
const programIdsByName = new Map<string, Set<string>>();

for (const major of seedMajors) {
  const nameKey = normalizeName(major.name);
  const matchedRecords = getMatchedDbRecords(major.name);
  const comboSet = new Set(major.admissionsCombos || []);
  const institutionSet = new Set<string>();
  const programIds = new Set<string>();
  for (const r of matchedRecords) {
    r.subject_combinations?.forEach((c) => comboSet.add(c));
    institutionSet.add(r.institution_code);
    programIds.add(r.program_id);
  }
  programIdsByName.set(nameKey, programIds);
  catalogByName.set(nameKey, {
    id: major.codeTT09,
    codeTT09: major.codeTT09,
    codeTT74: major.codeTT74,
    isOfficialCode: true,
    name: major.name,
    sector: major.sector || 'NGANH_KHAC',
    admissionsCombos: [...comboSet].sort(),
    targetJobs: [...new Set(major.targetJobs || [])],
    institutionCodes: [...institutionSet].sort(),
    programCount: programIds.size,
    admissionRecordCount: matchedRecords.length
  });
}

for (const [nameKey, records] of admissionsByMajor) {
  const name = records[0]?.audited_major_name;
  if (!name) continue;

  let major = catalogByName.get(nameKey);
  if (!major) {
    const inferredSector = records[0]?.institution_code
      ? (institutionsByCode.get(records[0].institution_code)?.primary_sector || 'NGANH_KHAC')
      : 'NGANH_KHAC';
    const stdCode = resolveStandard7DigitMajorCode(name, inferredSector);
    const id = (stdCode || 'UNMAPPED') + '-' + slugify(name).slice(0, 24);
    major = {
      id,
      codeTT09: stdCode || 'Đang cập nhật',
      isOfficialCode: Boolean(stdCode),
      name,
      sector: inferredSector,
      admissionsCombos: [],
      targetJobs: [],
      institutionCodes: [],
      programCount: 0,
      admissionRecordCount: 0
    };
    catalogByName.set(nameKey, major);
  }

  const comboSet = new Set(major.admissionsCombos);
  const institutionSet = new Set(major.institutionCodes);
  const programIds = new Set<string>();
  const sectorVotes = new Map<string, number>();

  for (const record of records) {
    record.subject_combinations?.forEach((combo) => comboSet.add(combo));
    institutionSet.add(record.institution_code);
    programIds.add(record.program_id);

    const sector = institutionsByCode.get(record.institution_code)?.primary_sector;
    if (sector) sectorVotes.set(sector, (sectorVotes.get(sector) || 0) + 1);
  }

  major.admissionsCombos = [...comboSet].sort();
  major.institutionCodes = [...institutionSet].sort();
  major.admissionRecordCount = records.length;

  const previousProgramIds = programIdsByName.get(nameKey) || new Set<string>();
  programIds.forEach((programId) => previousProgramIds.add(programId));
  programIdsByName.set(nameKey, previousProgramIds);
  major.programCount = previousProgramIds.size;

  if (!major.isOfficialCode && sectorVotes.size > 0) {
    major.sector = [...sectorVotes.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0][0];
  }
}

for (const major of catalogByName.values()) {
  const nameKey = normalizeName(major.name);
  const baseNameKey = normalizeName(major.name.replace(/\s*\([^)]*\)/g, ' '));
  const seedMatches = seedMajors.filter((candidate) =>
    candidate.codeTT09 === major.codeTT09 ||
    Boolean(major.codeTT74 && candidate.codeTT74 === major.codeTT74) ||
    normalizeName(candidate.name) === nameKey ||
    (baseNameKey.length >= 6 && normalizeName(candidate.name) === baseNameKey)
  );
  const pathways = MAJORS_DATA.filter((pathway) => {
    if (pathway.code === major.codeTT09 || pathway.code === major.codeTT74) return true;
    const pathwayName = normalizeName(pathway.name.replace(/\s*\([^)]*\)/g, ' '));
    return pathwayName.length >= 6 && (
      pathwayName === nameKey ||
      pathwayName === baseNameKey ||
      pathwayName.startsWith(baseNameKey) ||
      baseNameKey.startsWith(pathwayName)
    );
  });
  const prospectFallback = resolveAuditedCareerProspects(major.name, major.institutionCodes[0] || '');
  major.targetJobs = [...new Set([
    ...major.targetJobs,
    ...seedMatches.flatMap((s) => s.targetJobs || []),
    ...pathways.flatMap((pathway) => pathway.directlyRelatedJobs || []),
    ...(prospectFallback.directlyRelatedJobs || [])
  ])].filter(Boolean).slice(0, 6);
}

export const CAREER_CATALOG: CareerCatalogEntry[] = [...catalogByName.values()]
  .sort((a, b) => a.name.localeCompare(b.name, 'vi'));

/**
 * Resolve occupation options from the selected major, including direct seed
 * links, parent major names (ignoring bracketed specializations), and audited
 * sector career prospects so no catalog entry renders an empty job list.
 */
export function getTargetJobsForMajor(major: CareerCatalogEntry | null | undefined): string[] {
  if (!major) return [];

  const majorCodes = new Set([major.id, major.codeTT09, major.codeTT74].filter(Boolean));
  const majorName = normalizeName(major.name);
  const baseMajorName = normalizeName(major.name.replace(/\s*\([^)]*\)/g, ' '));
  const directlyLinkedMajors = seedMajors.filter((candidate) => {
    const candidateName = normalizeName(candidate.name);
    return (
      majorCodes.has(candidate.codeTT09) ||
      Boolean(candidate.codeTT74 && majorCodes.has(candidate.codeTT74)) ||
      candidateName === majorName ||
      (baseMajorName.length >= 6 && candidateName === baseMajorName)
    );
  });
  const relatedPathways = MAJORS_DATA.filter((pathway) => {
    if (majorCodes.has(pathway.code)) return true;
    const pathwayName = normalizeName(pathway.name.replace(/\s*\([^)]*\)/g, ' '));
    return pathwayName.length >= 6 && (
      pathwayName === majorName ||
      pathwayName === baseMajorName ||
      pathwayName.startsWith(baseMajorName) ||
      baseMajorName.startsWith(pathwayName)
    );
  });
  const prospectFallback = resolveAuditedCareerProspects(major.name, major.institutionCodes?.[0] || '');

  return [...new Set([
    ...(major.targetJobs || []),
    ...directlyLinkedMajors.flatMap((candidate) => candidate.targetJobs || []),
    ...relatedPathways.flatMap((pathway) => pathway.directlyRelatedJobs || []),
    ...(prospectFallback.directlyRelatedJobs || [])
  ])].filter(Boolean).slice(0, 6);
}

const majorCatalogByName = new Map(CAREER_CATALOG.map((major) => [normalizeName(major.name), major]));
const programsByInstitutionAndId = new Map<string, CareerProgramEntry>();

for (const record of AUDITED_MAJOR_METHOD_SCORING_DB) {
  const id = record.institution_code + ':' + record.program_id;
  const major = majorCatalogByName.get(normalizeName(record.audited_major_name));
  const institution = institutionsByCode.get(record.institution_code);
  const existing = programsByInstitutionAndId.get(id);

  if (existing) {
    record.subject_combinations?.forEach((combo) => {
      if (!existing.admissionsCombos.includes(combo)) existing.admissionsCombos.push(combo);
    });
    existing.admissionsCombos.sort();
    continue;
  }

  programsByInstitutionAndId.set(id, {
    id,
    majorCode: major?.codeTT09 || resolveStandard7DigitMajorCode(record.audited_major_name, institution?.primary_sector),
    name: record.audited_major_name,
    sector: major?.sector || institution?.primary_sector || 'NGANH_KHAC',
    admissionsCombos: [...new Set(record.subject_combinations || [])].sort(),
    institutionCode: record.institution_code,
    institutionName: institution?.official_name || record.institution_code,
    programId: record.program_id
  });
}

const official2026ProgramEvidence = official2026ProgramEvidenceData as CareerProgramEntry[];

for (const evidence of official2026ProgramEvidence) {
  const existing = [...programsByInstitutionAndId.values()].find((program) =>
    program.institutionCode === evidence.institutionCode &&
    (program.majorCode === evidence.majorCode ||
      normalizeName(program.name) === normalizeName(evidence.name))
  );
  if (!existing) {
    programsByInstitutionAndId.set(evidence.id, { ...evidence });
    continue;
  }
  existing.admissionsCombos = [...new Set([...existing.admissionsCombos, ...evidence.admissionsCombos])].sort();
  existing.verifiedYear = evidence.verifiedYear;
  existing.city = evidence.city;
  existing.region = evidence.region;
  existing.sourceTitle = evidence.sourceTitle;
  existing.sourceUrls = [...new Set([...(existing.sourceUrls || []), ...(evidence.sourceUrls || [])])];
}

for (const major of seedMajors) {
  const hasProgram = [...programsByInstitutionAndId.values()].some(
    (program) => normalizeName(program.name) === normalizeName(major.name)
  );
  if (hasProgram) continue;

  const id = 'SEED:' + major.codeTT09;
  programsByInstitutionAndId.set(id, {
    id,
    majorCode: major.codeTT09,
    name: major.name,
    sector: major.sector || 'NGANH_KHAC',
    admissionsCombos: [...new Set(major.admissionsCombos || [])].sort(),
    institutionCode: '',
    institutionName: '',
    programId: major.codeTT09
  });
}

export const CAREER_PROGRAM_CATALOG: CareerProgramEntry[] = [...programsByInstitutionAndId.values()]
  .sort((a, b) =>
    a.name.localeCompare(b.name, 'vi') ||
    a.institutionName.localeCompare(b.institutionName, 'vi') ||
    a.programId.localeCompare(b.programId, 'vi')
  );

export const CAREER_PROGRAM_COUNTS = {
  programChoices: CAREER_PROGRAM_CATALOG.length,
  uniqueMajorNames: CAREER_CATALOG.length
};

export const CAREER_CATALOG_COUNTS = {
  uniqueMajors: CAREER_CATALOG.length,
  admissionRecords: AUDITED_MAJOR_METHOD_SCORING_DB.length
};

export function getMajorAdmissionRecords(
  majorName: string,
  comboCode?: string | null
): MajorMethodScoringRecord[] {
  const records = getMatchedDbRecords(majorName);
  if (!comboCode) return records;
  const normalizedCombo = comboCode.trim().toUpperCase();
  return records.filter((record) =>
    record.subject_combinations?.some((combo) => combo.trim().toUpperCase() === normalizedCombo)
  );
}

export function getSectorTuitionBenchmark(sector: string) {
  const benchmarks = ((seedData as any).sectorTuitionBenchmarks?.sectors || []) as Array<{
    id: string;
    name: string;
    avg2026_2027: number;
    note?: string;
  }>;
  const benchmark = benchmarks.find((item) => item.id === sector);
  if (benchmark) return benchmark;

  const nationalAverage = (seedData as any).sectorTuitionBenchmarks?.nationalAverageMlnYear;
  return typeof nationalAverage === 'number'
    ? {
      id: 'NATIONAL_AVERAGE',
      name: 'Bình quân toàn quốc',
      avg2026_2027: nationalAverage,
      note: 'Mức bình quân tham khảo, không phải học phí của một trường cụ thể.'
    }
    : null;
}
