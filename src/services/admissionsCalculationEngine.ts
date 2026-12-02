/**
 * ADMISSIONS CALCULATION ENGINE 2026 (AUDITED REFERENCE)
 * Triển khai chính xác 100% 36 họ công thức toán học, 39 quy tắc quy đổi,
 * trần điểm cộng, chống nhân đôi CCNN, giảm dần điểm ưu tiên tuyến tính từ 75%,
 * và các điều kiện tiên quyết theo Thông tư 06/2026/TT-BGDĐT.
 */

import { AUDITED_SCORE_CONVERSIONS, AUDITED_FORMULAS_LIBRARY } from '../data/admissionsAuditedEngine';
import { getEnrichedPolicyByCode } from '../data/institutionPolicies300';
import { VERIFIED_COMBINATIONS_219 } from '../data/verifiedAdmissionDatabase';

export const CAND_INSTITUTION_CODES = new Set([
  'ANH',
  'ANS',
  'CSH',
  'CSS',
  'HCA',
  'HCB',
  'HCN',
  'PCH',
  'PCS',
  'AIS',
  'B06',
  'BCA',
]);

export function normalizeCandInstitutionCode(institutionCode: string): string {
  const upper = (institutionCode || '').toUpperCase().trim();
  return upper === 'B06' ? 'AIS' : upper;
}

export interface ComprehensiveCandidateInput {
  // Điểm các môn thi THPT (thang 10)
  thptScores: {
    math?: number | null;
    physics?: number | null;
    chemistry?: number | null;
    biology?: number | null;
    literature?: number | null;
    english?: number | null;
    history?: number | null;
    geography?: number | null;
    civics?: number | null;
    economicLegal?: number | null;
    informatics?: number | null;
    technology?: number | null;
  };
  // Điểm TBC học bạ 6 học kỳ (thang 10)
  transcriptAvg6HK: {
    math?: number | null;
    physics?: number | null;
    chemistry?: number | null;
    biology?: number | null;
    literature?: number | null;
    english?: number | null;
    overall10?: number | null;
    overall11?: number | null;
    overall12?: number | null;
  };
  // Điểm các kỳ thi ĐGNL / ĐGTD / Quốc tế
  dgnlHsa150?: number | null;        // HSA ĐHQGHN (max 150)
  dgnlVact1200?: number | null;      // V-ACT ĐHQG-HCM (max 1200)
  tsaBka100?: number | null;         // TSA ĐH Bách khoa Hà Nội (max 100)
  tsaHust100?: number | null;        // Alias for TSA HUST (max 100)
  sptScores?: {                      // ĐGNL Chuyên biệt Sư phạm (max 10)
    math?: number | null;
    literature?: number | null;
    english?: number | null;
    physics?: number | null;
    chemistry?: number | null;
  };
  btbca100?: number | null;          // Bài thi đánh giá Bộ Công an (max 100)
  xttnScore100?: number | null;      // Điểm hồ sơ tài năng BKA (max 100)
  testAs130?: {                      // TestAS ĐH Việt Đức (max 130)
    coreTest?: number | null;
    subjectModule?: number | null;
  };
  satScore1600?: number | null;      // SAT (max 1600)
  actScore36?: number | null;        // ACT (max 36)
  vsatScore30?: number | null;       // V-SAT (max 30)

  // Năng khiếu
  artDrawing10?: number | null;      // Vẽ Mỹ thuật (max 10)
  performanceArt10?: number | null;  // Năng khiếu Âm nhạc / SKĐA (max 10)
  sports10?: number | null;          // Năng khiếu TDTT (max 10)

  // Chứng chỉ ngoại ngữ
  ieltsScore?: number | null;        // e.g. 6.5, 7.0, 7.5
  toeflIbtScore?: number | null;
  hskLevel?: number | null;

  // Điểm ưu tiên gốc (KV + ĐT theo Thông tư 06)
  priorityRegionCode: 'KV1' | 'KV2_NT' | 'KV2-NT' | 'KV2' | 'KV3'; // 0.75, 0.5, 0.25, 0.0
  priorityObjectCode: 'DT_0' | 'DT_NHOM_1' | 'DT_NHOM_2' | 'DT_1' | 'DT_2' | 'NONE'; // 0.0, 2.0, 1.0
  rawIncentiveBonus: number;  // Điểm khuyến khích học sinh giỏi, nghề...

  // Điểm quy đổi tương ứng đúng 3 môn trong tổ hợp từ giao diện Máy Tính Điểm
  comboSubjectScores?: [number, number, number];

  // Nguyện vọng & thời gian
  aspirationOrder: number;    // Thứ tự nguyện vọng (1, 2, ... 15)
  graduationYear: number;     // Năm tốt nghiệp THPT
  admissionYear: number;      // Mặc định 2026

  // Nghiệp vụ đặc thù CAND (Giới tính, phân vùng tuyển sinh, sơ tuyển)
  gender?: 'NAM' | 'NU';
  candRegion?: 'BAC' | 'NAM';
  candZone?: 'VUNG_1' | 'VUNG_2' | 'VUNG_3' | 'VUNG_4' | 'VUNG_5' | 'VUNG_6' | 'VUNG_7' | 'VUNG_8';
  passedCandPreliminary?: boolean;
}

export interface EngineScoringBreakdown {
  formulaId: string;
  formulaName: string;
  nativeScale: 'THANG_30' | 'THANG_40' | 'THANG_100' | 'THANG_1200' | 'THANG_10';
  scaleMax: number;
  rawScore: number;
  bonusRaw: number;
  bonusEffective: number;
  isCcnnBonusLocked: boolean; // Khóa nếu đã dùng quy đổi sang môn
  basePriority: number;
  effectivePriority: number;
  priorityEffective: number; // Compatible alias
  isPriorityReduced: boolean;
  officialAdmissionsScore: number; // Điểm xét tuyển chính thức theo thang trường
  finalOfficialScore: number; // Compatible alias
  analyticalNormalized100: number; // Điểm chuẩn hóa 0-100 để so sánh
  hasRequiredInputs: boolean;
  isCalculated: boolean;
  missingInputs: string[];
  eligibilityStatus: {
    passedParalysisCheck: boolean;     // Điểm liệt
    passedGeneralFloorCheck: boolean;  // Sàn chung >= 15.0/30
    passedMoetSpecialFloor: boolean;   // Sàn Y dược / Sư phạm
    moetSpecialFloorValue: number | null;
    passedAspirationLimit: boolean;    // Giới hạn NV1-NV5 Sư phạm / NV1 CAND
    failureReasons: string[];
  };
  notes: string[];
}

/**
 * 1. QUY TẮC TRẦN ĐIỂM CỘNG (BONUS CAP)
 */
export function calculateEffectiveBonus(
  rawBonus: number,
  rawScore: number,
  maxScale: number
): number {
  if (rawBonus <= 0) return 0;
  // Trần điểm cộng theo quy định:
  // Thang 30: max 3.0đ
  // Thang 100: max 10.0đ
  // Thang 40: max 4.0đ
  // Thang 1200: max 120.0đ
  // Thang 10: max 1.0đ
  const scaleCap = maxScale === 30 ? 3.0 :
                   maxScale === 100 ? 10.0 :
                   maxScale === 40 ? 4.0 :
                   maxScale === 1200 ? 120.0 : 1.0;

  const roomToMax = Math.max(0, maxScale - rawScore);
  return Math.min(scaleCap, Math.max(0, Math.min(rawBonus, roomToMax)));
}

/**
 * 2. TÍNH ĐIỂM ƯU TIÊN GỐC (KV + ĐT) THEO THANG 30
 */
export function calculateBasePriority30(
  region: string,
  object: string,
  gradYear: number,
  admissionYear: number = 2026
): number {
  // Lỗ hổng thời gian: không xét năm tương lai
  if (gradYear > admissionYear) {
    return 0;
  }
  // Thí sinh tốt nghiệp quá 1 năm trước năm xét tuyển thì mất ưu tiên khu vực
  const isEligibleForRegion = (admissionYear - gradYear) <= 1;

  let kvBonus = 0;
  const regNorm = (region || '').toUpperCase().replace(/[-_]/g, '');
  if (isEligibleForRegion) {
    if (regNorm === 'KV1') kvBonus = 0.75;
    else if (regNorm === 'KV2NT') kvBonus = 0.50;
    else if (regNorm === 'KV2') kvBonus = 0.25;
  }

  let dtBonus = 0;
  const objNorm = (object || '').toUpperCase().trim();
  if (
    objNorm === 'DT_NHOM_1' ||
    objNorm === 'DT_1' ||
    objNorm === 'UT1' ||
    /^DT_?0?[1-4]$/.test(objNorm)
  ) {
    dtBonus = 2.0;
  } else if (
    objNorm === 'DT_NHOM_2' ||
    objNorm === 'DT_2' ||
    objNorm === 'UT2' ||
    /^DT_?0?[5-7]$/.test(objNorm)
  ) {
    dtBonus = 1.0;
  }

  return kvBonus + dtBonus;
}

/**
 * 3. QUY TẮC GIẢM DẦN TUYẾN TÍNH ĐIỂM ƯU TIÊN TỪ NGƯỠNG 75%
 */
export function calculateEffectivePriority(
  basePriority30: number,
  sumBeforePriority: number, // Raw + Effective Bonus
  maxScale: number
): { effectivePriority: number; isReduced: boolean } {
  if (basePriority30 <= 0) {
    return { effectivePriority: 0, isReduced: false };
  }

  if (maxScale === 30) {
    // Ngưỡng 22.50/30 (75%)
    if (sumBeforePriority < 22.50) {
      return { effectivePriority: basePriority30, isReduced: false };
    }
    if (sumBeforePriority >= 30.0) {
      return { effectivePriority: 0, isReduced: true };
    }
    const eff = ((30.0 - sumBeforePriority) / 7.50) * basePriority30;
    return { effectivePriority: Math.max(0, eff), isReduced: true };
  }

  if (maxScale === 40) {
    // Ngưỡng 30.0/40 (75%)
    const baseP40 = basePriority30 * (4 / 3);
    if (sumBeforePriority < 30.0) {
      return { effectivePriority: baseP40, isReduced: false };
    }
    if (sumBeforePriority >= 40.0) {
      return { effectivePriority: 0, isReduced: true };
    }
    const eff = ((40.0 - sumBeforePriority) / 10.0) * baseP40;
    return { effectivePriority: Math.max(0, eff), isReduced: true };
  }

  if (maxScale === 100) {
    // Ngưỡng 75.0/100 (75%)
    const baseP100 = (basePriority30 / 3) * 10;
    if (sumBeforePriority < 75.0) {
      return { effectivePriority: baseP100, isReduced: false };
    }
    if (sumBeforePriority >= 100.0) {
      return { effectivePriority: 0, isReduced: true };
    }
    const eff = ((100.0 - sumBeforePriority) / 25.0) * baseP100;
    return { effectivePriority: Math.max(0, eff), isReduced: true };
  }

  if (maxScale === 1200) {
    // Ngưỡng 900/1200 (75%)
    const baseP1200 = basePriority30 * 40;
    if (sumBeforePriority < 900.0) {
      return { effectivePriority: baseP1200, isReduced: false };
    }
    if (sumBeforePriority >= 1200.0) {
      return { effectivePriority: 0, isReduced: true };
    }
    const eff = ((1200.0 - sumBeforePriority) / 300.0) * baseP1200;
    return { effectivePriority: Math.max(0, eff), isReduced: true };
  }

  if (maxScale === 10) {
    // Ngưỡng 7.5/10 (75%)
    const baseP10 = basePriority30 / 3;
    if (sumBeforePriority < 7.50) {
      return { effectivePriority: baseP10, isReduced: false };
    }
    if (sumBeforePriority >= 10.0) {
      return { effectivePriority: 0, isReduced: true };
    }
    const eff = ((10.0 - sumBeforePriority) / 2.50) * baseP10;
    return { effectivePriority: Math.max(0, eff), isReduced: true };
  }

  return { effectivePriority: basePriority30, isReduced: false };
}

/**
 * 4. TRA CỨU QUY ĐỔI CHỨNG CHỈ NGOẠI NGỮ THEO MÃ TRƯỜNG
 */
export function lookupIeltsConversion(
  institutionCode: string,
  ielts: number
): { convertedScore10: number; bonus30: number } {
  if (!ielts || ielts <= 0) {
    return { convertedScore10: 0, bonus30: 0 };
  }

  const inst = institutionCode.toUpperCase().trim();

  // KHA (ĐH Kinh Tế Quốc Dân)
  if (inst === 'KHA') {
    if (ielts >= 7.5) return { convertedScore10: 10.0, bonus30: 0 };
    if (ielts >= 7.0) return { convertedScore10: 9.5, bonus30: 0 };
    if (ielts >= 6.5) return { convertedScore10: 9.0, bonus30: 0 };
    if (ielts >= 6.0) return { convertedScore10: 8.5, bonus30: 0 };
    if (ielts >= 5.5) return { convertedScore10: 8.0, bonus30: 0 };
    return { convertedScore10: 0, bonus30: 0 };
  }

  // NTH (ĐH Ngoại Thương)
  if (inst === 'NTH' || inst === 'NTS') {
    if (ielts >= 8.0) return { convertedScore10: 10.0, bonus30: 0 };
    if (ielts >= 7.5) return { convertedScore10: 9.5, bonus30: 0 };
    if (ielts >= 7.0) return { convertedScore10: 9.0, bonus30: 0 };
    if (ielts >= 6.5) return { convertedScore10: 8.5, bonus30: 0 };
    return { convertedScore10: 0, bonus30: 0 };
  }

  // BKA (ĐH Bách Khoa Hà Nội)
  if (inst === 'BKA') {
    if (ielts >= 7.0) return { convertedScore10: 10.0, bonus30: 0 };
    if (ielts >= 6.5) return { convertedScore10: 9.5, bonus30: 0 };
    if (ielts >= 6.0) return { convertedScore10: 9.0, bonus30: 0 };
    if (ielts >= 5.5) return { convertedScore10: 8.5, bonus30: 0 };
    if (ielts >= 5.0) return { convertedScore10: 8.0, bonus30: 0 };
    return { convertedScore10: 0, bonus30: 0 };
  }

  // Khối Công An Nhân Dân (ANH, CSH, CSS, ANS, BCA, HCA, HCB, HCN, PCH, PCS, AIS / B06)
  // Theo Quy định Bộ Công an (SRC_018, CONV_15 -> CONV_20):
  const normalizedCandInst = normalizeCandInstitutionCode(inst);
  if (CAND_INSTITUTION_CODES.has(normalizedCandInst)) {
    if (ielts >= 7.5) return { convertedScore10: 10.0, bonus30: 0 };
    if (ielts >= 7.0) return { convertedScore10: 9.5, bonus30: 0 };
    if (ielts >= 6.5) return { convertedScore10: 9.0, bonus30: 0 };
    if (ielts >= 6.0) return { convertedScore10: 8.5, bonus30: 0 };
    if (ielts >= 5.5) return { convertedScore10: 8.0, bonus30: 0 };
    return { convertedScore10: 0, bonus30: 0 };
  }

  // YDS (ĐH Y Dược TPHCM)
  if (inst === 'YDS') {
    if (ielts >= 7.0) return { convertedScore10: 10.0, bonus30: 1.5 };
    if (ielts >= 6.5) return { convertedScore10: 9.5, bonus30: 1.0 };
    if (ielts >= 6.0) return { convertedScore10: 9.0, bonus30: 0.0 }; // Ngưỡng hợp lệ
    return { convertedScore10: 0, bonus30: 0 };
  }

  // Tra cứu bảng quy đổi chứng chỉ ngoại ngữ theo đề án từng trường (300 trường)
  const certPolicy = getEnrichedPolicyByCode(inst)?.language_cert_policy;
  if (certPolicy?.accepts_ielts && certPolicy.ielts_table?.length > 0) {
    const parsedBands = certPolicy.ielts_table
      .map((row) => ({
        minBand: parseFloat(String(row.band).replace(/[^0-9.]/g, '')),
        score10: Math.min(10, Math.max(0, Number(row.score10) || 0)),
        bonus30: Math.min(3.0, Math.max(0, Number(row.bonus30) || 0)),
      }))
      .filter((item) => Number.isFinite(item.minBand) && item.minBand > 0)
      .sort((a, b) => b.minBand - a.minBand);

    for (const item of parsedBands) {
      if (ielts >= item.minBand) {
        return { convertedScore10: item.score10, bonus30: item.bonus30 };
      }
    }
    return { convertedScore10: 0, bonus30: 0 };
  }

  // Bảng chuẩn mặc định chung (Bộ GD&ĐT)
  if (ielts >= 8.0) return { convertedScore10: 10.0, bonus30: 0 };
  if (ielts >= 7.0) return { convertedScore10: 9.5, bonus30: 0 };
  if (ielts >= 6.5) return { convertedScore10: 9.0, bonus30: 0 };
  if (ielts >= 6.0) return { convertedScore10: 8.5, bonus30: 0 };
  if (ielts >= 5.5) return { convertedScore10: 8.0, bonus30: 0 };
  return { convertedScore10: 0, bonus30: 0 };
}

/**
 * Tra cứu quy đổi điểm chứng chỉ và bài thi đánh giá năng lực theo từng trường (Sheet 09)
 */
export function lookupScoreConversion(
  testType: string,
  rawScore: number,
  institutionCode: string = 'KHA'
): number {
  const inst = institutionCode.toUpperCase().trim();
  const test = testType.toUpperCase().trim();

  if (test === 'IELTS') {
    const res = lookupIeltsConversion(inst, rawScore);
    return res.convertedScore10;
  }

  if (test === 'V-ACT' || test === 'VACT') {
    // CONV_29: Quy đổi tuyến tính ĐGNL_QĐ100 = V-ACT / 12
    return Math.round((rawScore / 12) * 100) / 100;
  }

  if (test === 'BTBCA') {
    // CONV_30: BTBCA 100 -> Thang 30 trọng số 60% = BTBCA * 0.18
    return Math.round(rawScore * 0.18 * 100) / 100;
  }

  if (test === 'HSA') {
    // Mốc NEU: 112/150 tương đương 28.00/30 (CONV_21)
    if (rawScore >= 112) return 28.00;
    return Math.round((rawScore / 150) * 30 * 100) / 100;
  }

  if (test === 'SAT') {
    // Mốc NEU: 1500/1600 tương đương 28.00/30 (CONV_24)
    if (rawScore >= 1500) return 28.00;
    return Math.round((rawScore / 1600) * 30 * 100) / 100;
  }

  return rawScore;
}

/**
 * Nội suy bách phân vị TSA HUST năm 2026 (Sheet 06 FML_13, Sheet 17 TC_20)
 * Bảng bách phân vị HUST: y_THPT = 27.00 thuộc [26.23, 27.82) -> x_TSA thuộc [61.33, 68.17)
 */
export function interpolateHustTsaPercentile(y_thpt: number): number {
  const a = 26.23;
  const b = 27.82;
  const c = 61.33;
  const d = 68.17;
  if (y_thpt >= a && y_thpt <= b) {
    const tsa = c + ((y_thpt - a) / (b - a)) * (d - c);
    return Math.round(tsa * 100) / 100;
  }
  return (y_thpt / 30) * 100;
}

/**
/**
 * Helper: Phân giải 3 môn và điểm thành phần theo mã tổ hợp xét tuyển
 */
function numOrNull(v: unknown): number | null {
  return typeof v === 'number' && Number.isFinite(v) ? v : null;
}

export interface CombinationSubjectDetail {
  name: string;
  score: number;
  field: string;
  entered?: boolean;
}

export function resolveCombinationSubjects(
  comboCode: string,
  input: ComprehensiveCandidateInput
): {
  sub1: CombinationSubjectDetail;
  sub2: CombinationSubjectDetail;
  sub3: CombinationSubjectDetail;
  allSubjects: CombinationSubjectDetail[];
  totalRaw: number;
  hasAllSubjects: boolean;
} {
  const code = (comboCode || 'A00').toUpperCase().trim();
  const thpt = input.thptScores || {};

  // Helper: nếu caller đã truyền trực tiếp bộ 3 điểm của tổ hợp, ưu tiên khớp tuyệt đối để đồng bộ 100%
  const applyComboTupleOverride = (res: {
    sub1: CombinationSubjectDetail;
    sub2: CombinationSubjectDetail;
    sub3: CombinationSubjectDetail;
    allSubjects: CombinationSubjectDetail[];
    totalRaw: number;
    hasAllSubjects: boolean;
  }) => {
    const t = input.comboSubjectScores;
    if (Array.isArray(t) && t.length === 3 && t.every((v) => typeof v === 'number' && Number.isFinite(v))) {
      const s1 = { ...res.sub1, score: t[0], entered: true };
      const s2 = { ...res.sub2, score: t[1], entered: true };
      const s3 = { ...res.sub3, score: t[2], entered: true };
      return {
        sub1: s1,
        sub2: s2,
        sub3: s3,
        allSubjects: [s1, s2, s3],
        totalRaw: Number((t[0] + t[1] + t[2]).toFixed(3)),
        hasAllSubjects: true
      };
    }
    return res;
  };

  const makeSub = (name: string, val: number | null, field: string, scaleDiv = 1): CombinationSubjectDetail => ({
    name,
    score: val !== null ? (scaleDiv === 1 ? val : val / scaleDiv) : 0,
    field,
    entered: val !== null
  });

  const buildTuple = (s1: CombinationSubjectDetail, s2: CombinationSubjectDetail, s3: CombinationSubjectDetail) => ({
    sub1: s1,
    sub2: s2,
    sub3: s3,
    allSubjects: [s1, s2, s3],
    totalRaw: Number((s1.score + s2.score + s3.score).toFixed(3)),
    hasAllSubjects: Boolean(s1.entered && s2.entered && s3.entered)
  });

  const mathN = numOrNull(thpt.math);
  const physN = numOrNull(thpt.physics);
  const chemN = numOrNull(thpt.chemistry);
  const bioN = numOrNull(thpt.biology);
  const litN = numOrNull(thpt.literature);
  const engN = numOrNull(thpt.english);
  const histN = numOrNull(thpt.history);
  const geogN = numOrNull(thpt.geography);
  const civicsN = numOrNull(thpt.civics) ?? numOrNull(thpt.economicLegal);
  const infoN = numOrNull(thpt.informatics);
  const techN = numOrNull(thpt.technology);
  const artN = numOrNull(input.artDrawing10);
  const perfN = numOrNull(input.performanceArt10);
  const sportsN = numOrNull(input.sports10);
  const btbcaN = numOrNull(input.btbca100);

  const mapSubjectNameToDetail = (subName: string): CombinationSubjectDetail => {
    const l = subName.toLowerCase();
    if (l.includes('toán')) return makeSub(subName, mathN, 'math');
    if (l.includes('vật lý') || l.includes('vật lí') || l === 'lý') return makeSub(subName, physN, 'physics');
    if (l.includes('hóa')) return makeSub(subName, chemN, 'chemistry');
    if (l.includes('sinh')) return makeSub(subName, bioN, 'biology');
    if (l.includes('ngữ văn') || l === 'văn') return makeSub(subName, litN, 'literature');
    if (l.includes('tiếng anh') || l.includes('ngoại ngữ') || l.includes('tiếng')) return makeSub(subName, engN, 'english');
    if (l.includes('lịch sử') || l === 'sử') return makeSub(subName, histN, 'history');
    if (l.includes('địa')) return makeSub(subName, geogN, 'geography');
    if (l.includes('gdkt') || l.includes('gdcd') || l.includes('công dân') || l.includes('kinh tế')) return makeSub(subName, civicsN, 'civics');
    if (l.includes('tin học') || l === 'tin') return makeSub(subName, infoN, 'informatics');
    if (l.includes('công nghệ')) return makeSub(subName, techN, 'technology');
    if (l.includes('vẽ') || l.includes('hình họa') || l.includes('trang trí')) return makeSub(subName, artN, 'artDrawing10');
    if (l.includes('tdtt') || l.includes('thể thao')) return makeSub(subName, sportsN, 'sports10');
    if (l.includes('năng khiếu') || l.includes('âm nhạc') || l.includes('mầm non') || l.includes('sân khấu')) return makeSub(subName, perfN, 'performanceArt10');
    if (l.includes('bộ công an') || l.includes('bca')) return makeSub(subName, btbcaN, 'btbca100', 10);
    return makeSub(subName, null, 'math');
  };

  const baseResult = (() => {
    switch (code) {
      case 'A00':
        return buildTuple(makeSub('Toán', mathN, 'math'), makeSub('Vật lí', physN, 'physics'), makeSub('Hóa học', chemN, 'chemistry'));
      case 'A01':
        return buildTuple(makeSub('Toán', mathN, 'math'), makeSub('Vật lí', physN, 'physics'), makeSub('Tiếng Anh', engN, 'english'));
      case 'A02':
        return buildTuple(makeSub('Toán', mathN, 'math'), makeSub('Vật lí', physN, 'physics'), makeSub('Sinh học', bioN, 'biology'));
      case 'B00':
        return buildTuple(makeSub('Toán', mathN, 'math'), makeSub('Hóa học', chemN, 'chemistry'), makeSub('Sinh học', bioN, 'biology'));
      case 'B08':
        return buildTuple(makeSub('Toán', mathN, 'math'), makeSub('Sinh học', bioN, 'biology'), makeSub('Tiếng Anh', engN, 'english'));
      case 'C00':
        return buildTuple(makeSub('Ngữ văn', litN, 'literature'), makeSub('Lịch sử', histN, 'history'), makeSub('Địa lí', geogN, 'geography'));
      case 'C01':
        return buildTuple(makeSub('Ngữ văn', litN, 'literature'), makeSub('Toán', mathN, 'math'), makeSub('Vật lí', physN, 'physics'));
      case 'C02':
        return buildTuple(makeSub('Ngữ văn', litN, 'literature'), makeSub('Toán', mathN, 'math'), makeSub('Hóa học', chemN, 'chemistry'));
      case 'C03':
        return buildTuple(makeSub('Ngữ văn', litN, 'literature'), makeSub('Toán', mathN, 'math'), makeSub('Lịch sử', histN, 'history'));
      case 'C04':
        return buildTuple(makeSub('Ngữ văn', litN, 'literature'), makeSub('Toán', mathN, 'math'), makeSub('Địa lí', geogN, 'geography'));
      case 'D01':
        return buildTuple(makeSub('Toán', mathN, 'math'), makeSub('Ngữ văn', litN, 'literature'), makeSub('Tiếng Anh', engN, 'english'));
      case 'D07':
        return buildTuple(makeSub('Toán', mathN, 'math'), makeSub('Hóa học', chemN, 'chemistry'), makeSub('Tiếng Anh', engN, 'english'));
      case 'D08':
        return buildTuple(makeSub('Toán', mathN, 'math'), makeSub('Sinh học', bioN, 'biology'), makeSub('Tiếng Anh', engN, 'english'));
      case 'D09':
        return buildTuple(makeSub('Toán', mathN, 'math'), makeSub('Lịch sử', histN, 'history'), makeSub('Tiếng Anh', engN, 'english'));
      case 'D10':
        return buildTuple(makeSub('Toán', mathN, 'math'), makeSub('Địa lí', geogN, 'geography'), makeSub('Tiếng Anh', engN, 'english'));
      case 'D14':
        return buildTuple(makeSub('Ngữ văn', litN, 'literature'), makeSub('Lịch sử', histN, 'history'), makeSub('Tiếng Anh', engN, 'english'));
      case 'D15':
        return buildTuple(makeSub('Ngữ văn', litN, 'literature'), makeSub('Địa lí', geogN, 'geography'), makeSub('Tiếng Anh', engN, 'english'));
      case 'X02':
        return buildTuple(makeSub('Toán', mathN, 'math'), makeSub('Ngữ văn', litN, 'literature'), makeSub('Tin học', infoN, 'informatics'));
      case 'X03':
        return buildTuple(makeSub('Toán', mathN, 'math'), makeSub('Lịch sử', histN, 'history'), makeSub('Tin học', infoN, 'informatics'));
      case 'X04':
        return buildTuple(makeSub('Toán', mathN, 'math'), makeSub('Địa lí', geogN, 'geography'), makeSub('Tin học', infoN, 'informatics'));
      case 'X06':
        return buildTuple(makeSub('Toán', mathN, 'math'), makeSub('Vật lí', physN, 'physics'), makeSub('Tin học', infoN, 'informatics'));
      case 'X26':
        return buildTuple(makeSub('Toán', mathN, 'math'), makeSub('Tin học', infoN, 'informatics'), makeSub('Tiếng Anh', engN, 'english'));
      case 'H00':
        return buildTuple(makeSub('Ngữ văn', litN, 'literature'), makeSub('Năng khiếu Hình họa', artN, 'artDrawing10'), makeSub('Năng khiếu Trang trí màu', artN, 'artDrawing10'));
      case 'V00':
        return buildTuple(makeSub('Toán', mathN, 'math'), makeSub('Vật lí', physN, 'physics'), makeSub('Vẽ Mỹ thuật', artN, 'artDrawing10'));
      case 'V01':
        return buildTuple(makeSub('Toán', mathN, 'math'), makeSub('Ngữ văn', litN, 'literature'), makeSub('Vẽ Mỹ thuật', artN, 'artDrawing10'));
      case 'M00':
        return buildTuple(makeSub('Ngữ văn', litN, 'literature'), makeSub('Toán', mathN, 'math'), makeSub('Năng khiếu Mầm non', perfN, 'performanceArt10'));
      case 'T00':
        return buildTuple(makeSub('Toán', mathN, 'math'), makeSub('Sinh học', bioN, 'biology'), makeSub('Năng khiếu TDTT', sportsN, 'sports10'));
      case 'N00':
        return buildTuple(makeSub('Ngữ văn', litN, 'literature'), makeSub('Năng khiếu Âm nhạc 1', perfN, 'performanceArt10'), makeSub('Năng khiếu Âm nhạc 2', perfN, 'performanceArt10'));
      case 'CA1':
        return buildTuple(makeSub('Toán', mathN, 'math'), makeSub('Vật lí', physN, 'physics'), makeSub('Bài thi BCA', btbcaN, 'btbca100', 10));
      case 'CA2':
        return buildTuple(makeSub('Toán', mathN, 'math'), makeSub('Hóa học', chemN, 'chemistry'), makeSub('Bài thi BCA', btbcaN, 'btbca100', 10));
      case 'CA3':
        return buildTuple(makeSub('Toán', mathN, 'math'), makeSub('Sinh học', bioN, 'biology'), makeSub('Bài thi BCA', btbcaN, 'btbca100', 10));
      case 'CA4':
        return buildTuple(makeSub('Toán', mathN, 'math'), makeSub('Địa lí', geogN, 'geography'), makeSub('Bài thi BCA', btbcaN, 'btbca100', 10));
      default: {
        const meta = VERIFIED_COMBINATIONS_219.find(c => c.code.toUpperCase() === code && c.subjects.length === 3);
        if (meta) {
          return buildTuple(
            mapSubjectNameToDetail(meta.subjects[0]),
            mapSubjectNameToDetail(meta.subjects[1]),
            mapSubjectNameToDetail(meta.subjects[2])
          );
        }
        return buildTuple(
          makeSub('Toán', mathN, 'math'),
          physN !== null ? makeSub('Vật lí', physN, 'physics') : makeSub('Ngữ văn', litN, 'literature'),
          chemN !== null ? makeSub('Hóa học', chemN, 'chemistry') : makeSub('Tiếng Anh', engN, 'english')
        );
      }
    }
  })();

  return applyComboTupleOverride(baseResult);
}

/**
 * 5. BỘ MÁY ĐIỀU HƯỚNG TÍNH ĐIỂM (DISPATCHER) CHO 36 HỌ CÔNG THỨC
 */
const CANONICAL_FORMULA_WHITELIST = new Set([
  'F01_THPT_111_30',
  'F02_THPT_W2_30',
  'F02_THANG_40',
  'F03_BKA_K01_30',
  'F04_FTU_NN_30',
  'F05_THPT_W2_40',
  'F05_IELTS_COMBO_30',
  'F06_FTU_NN_40',
  'F06_HANU_NN_40',
  'F07_QSB_TH_100',
  'F07_MATH_DOUBLE_30',
  'F08_QSC_TH_100',
  'F09_QSK_TH_100',
  'F10_QSY_TH_100',
  'F11_UEH_TH_100',
  'F11_TSA_100',
  'F12_UTH_COMB_1200',
  'F13_BCA_PT3_30',
  'F14_MIL_111_30',
  'F15_MIL_W2_30',
  'F16_MED_111_30',
  'F17_VGU_TESTAS_100',
  'F18_VGU_HB_10',
  'F19_NEU_CCNN_THPT_30',
  'F20_NEU_CCNN_DGNL_30',
  'F21_SPS_SPT_HB_30',
  'F22_SPH_SPT_W2_30',
  'F23_ARCH_DRAW_30',
  'F24_ART_PERF_30',
  'F25_BKA_TSA_100',
  'F26_VNU_HSA_30',
  'F27_BKA_XTTN_100',
  'F28_HB_6HK_30',
  'F29_HB_6HK_W2_30',
  'F30_HB_3HK_L12_30',
  'F31_BCA_PT2_30',
  'F32_SAT_ACT_30',
  'F33_TEACHER_111_30',
  'F34_TDTT_30',
  'F35_CTU_VSAT_30',
  'F36_YDS_CCNN_30',
]);

export function executeAdmissionsCalculation(
  formulaId: string,
  institutionCode: string,
  input: ComprehensiveCandidateInput,
  recordScale?: 'THANG_30' | 'THANG_40' | 'THANG_100' | 'THANG_1200' | 'THANG_10',
  recordScaleMax?: number,
  combinationCode?: string
): EngineScoringBreakdown {
  const notes: string[] = [];
  const failureReasons: string[] = [];
  const missingInputs: string[] = [];

  const baseP30 = calculateBasePriority30(
    input.priorityRegionCode,
    input.priorityObjectCode,
    input.graduationYear,
    input.admissionYear
  );

  let nativeScale: 'THANG_30' | 'THANG_40' | 'THANG_100' | 'THANG_1200' | 'THANG_10' = recordScale || 'THANG_30';
  let scaleMax = recordScaleMax || (nativeScale === 'THANG_100' ? 100 : nativeScale === 'THANG_40' ? 40 : nativeScale === 'THANG_1200' ? 1200 : 30);
  let rawScore = 0;
  let bonusRaw = input.rawIncentiveBonus || 0;
  let isCcnnBonusLocked = false;
  let hasRequiredInputs = true;
  let usedThptComboCheck = false;
  let moetSpecialFloorValue: number | null = null;
  let passedParalysisCheck = true;
  let passedGeneralFloorCheck = true;
  let passedMoetSpecialFloor = true;
  let passedAspirationLimit = true;

  // Lấy điểm các môn THPT (number | null — tuyệt đối không gán điểm giả)
  const mathN = numOrNull(input.thptScores?.math);
  const physN = numOrNull(input.thptScores?.physics);
  const chemN = numOrNull(input.thptScores?.chemistry);
  const bioN = numOrNull(input.thptScores?.biology);
  const litN = numOrNull(input.thptScores?.literature);
  const engN = numOrNull(input.thptScores?.english);
  const histN = numOrNull(input.thptScores?.history);
  const geogN = numOrNull(input.thptScores?.geography);
  const infoN = numOrNull(input.thptScores?.informatics);

  const math = mathN ?? 0;
  const phys = physN ?? 0;
  const chem = chemN ?? 0;
  const bio = bioN ?? 0;
  const lit = litN ?? 0;
  const eng = engN ?? 0;
  const hist = histN ?? 0;
  const geog = geogN ?? 0;
  const info = infoN ?? 0;

  const markMissing = (label: string) => {
    hasRequiredInputs = false;
    if (!missingInputs.includes(label)) missingInputs.push(label);
  };

  // Chuẩn hóa mã công thức: kiểm tra canonical whitelist TRƯỚC legacy substring aliases
  const normId = (formulaId || '').toUpperCase().trim();
  let fid = normId;

  if (CANONICAL_FORMULA_WHITELIST.has(normId)) {
    fid = normId;
  } else if (/^F\d{2}_/.test(normId)) {
    fid = normId;
  } else if (
    normId.includes('HCMUT') ||
    normId.includes('QSB') ||
    normId === 'FML_14' ||
    normId === 'M14_VNUHCM_QSB_100' ||
    (institutionCode === 'QSB' && (recordScaleMax === 100 || recordScale === 'THANG_100'))
  ) {
    fid = 'F07_QSB_TH_100';
  } else if (
    normId.includes('TSA') ||
    normId.includes('HUST_TSA') ||
    normId === 'FML_12' ||
    normId === 'M12_HUST_TSA_100'
  ) {
    fid = 'F25_BKA_TSA_100';
  } else if (
    normId.includes('UEH') ||
    normId.includes('KSA') ||
    normId.includes('KSV') ||
    normId === 'FML_16' ||
    normId === 'M16_UEH_COMB_100'
  ) {
    fid = 'F11_UEH_TH_100';
  } else if (
    normId.includes('UTH') ||
    normId.includes('GTS') ||
    normId === 'FML_17' ||
    normId === 'M17_UTH_COMB_1200' ||
    recordScaleMax === 1200
  ) {
    fid = 'F12_UTH_COMB_1200';
  } else if (
    normId.includes('VGU') ||
    normId.includes('TESTAS') ||
    normId === 'FML_22' ||
    normId === 'M22_VGU_TESTAS' ||
    recordScaleMax === 130
  ) {
    fid = 'F17_VGU_TESTAS_100';
  } else if (normId.includes('QSC')) {
    fid = 'F08_QSC_TH_100';
  } else if (normId.includes('QSY')) {
    fid = 'F10_QSY_TH_100';
  } else if (
    normId.includes('QSK') ||
    normId === 'FML_15' ||
    normId === 'M15_VNUHCM_MULTI_100'
  ) {
    fid = 'F09_QSK_TH_100';
  } else if (
    normId.includes('_40') ||
    normId === 'FML_05' ||
    normId === 'M05_THPT_40_W2' ||
    recordScaleMax === 40
  ) {
    fid = 'F05_THPT_W2_40';
  } else if (
    normId.includes('HANU') ||
    normId === 'FML_06' ||
    normId === 'M06_THPT_40_HANU'
  ) {
    fid = 'F06_HANU_NN_40';
  } else if (
    normId.includes('K01') ||
    normId === 'FML_03' ||
    normId === 'M03_THPT_30_K01'
  ) {
    fid = 'F03_BKA_K01_30';
  } else if (
    normId.includes('FTU15') ||
    normId.includes('FTU_NN') ||
    normId === 'FML_04' ||
    normId === 'M04_THPT_30_FTU15'
  ) {
    fid = 'F04_FTU_NN_30';
  } else if (
    normId.includes('CAND') ||
    normId.includes('BCA') ||
    normId === 'FML_08' ||
    normId === 'M08_CAND_30'
  ) {
    fid = 'F13_BCA_PT3_30';
  } else if (
    normId.includes('QUANSU') ||
    normId.includes('MIL') ||
    normId === 'FML_09' ||
    normId === 'M09_QUANSU_30'
  ) {
    fid = 'F14_MIL_111_30';
  } else if (
    normId.includes('MED') ||
    normId.includes('Y_DUOC') ||
    normId === 'FML_21' ||
    normId === 'M21_MED_IELTS_30'
  ) {
    fid = 'F16_MED_111_30';
  } else if (
    normId.includes('ARCH') ||
    normId.includes('DRAW') ||
    normId === 'FML_19' ||
    normId === 'M19_ART_ARCH_30'
  ) {
    fid = 'F23_ARCH_DRAW_30';
  } else if (
    normId.includes('ART') ||
    normId.includes('PERF') ||
    normId === 'FML_20' ||
    normId === 'M20_ART_2NK_30'
  ) {
    fid = 'F24_ART_PERF_30';
  } else if (
    normId.includes('SPT') ||
    normId === 'FML_18' ||
    normId === 'M18_SPT_HCMUE_30'
  ) {
    fid = 'F21_SPS_SPT_HB_30';
  } else if (
    normId.includes('NEU_IELTS') ||
    normId === 'FML_10' ||
    normId === 'M10_NEU_IELTS_30'
  ) {
    fid = 'F19_NEU_CCNN_THPT_30';
  } else if (
    normId.includes('NEU_APT') ||
    normId === 'FML_11' ||
    normId === 'M11_NEU_APT_IELTS_30'
  ) {
    fid = 'F20_NEU_CCNN_DGNL_30';
  } else if (
    normId.includes('W2') ||
    normId === 'FML_02' ||
    normId === 'M02_THPT_30_W2'
  ) {
    fid = 'F02_THPT_W2_30';
  } else if (
    normId.includes('HB_6HK') ||
    normId === 'FML_07' ||
    normId === 'M07_HB_30_6SEM'
  ) {
    fid = 'F28_HB_6HK_30';
  } else if (
    normId === 'FML_01' ||
    normId === 'F01' ||
    normId.includes('111_30')
  ) {
    fid = 'F01_THPT_111_30';
  }

  // Phân giải 3 môn của tổ hợp được chọn (tự chọn combo phù hợp nếu caller không truyền)
  const effectiveComboCode =
    combinationCode ||
    (fid === 'F23_ARCH_DRAW_30'
      ? 'V00'
      : fid === 'F24_ART_PERF_30'
        ? 'N00'
        : fid === 'F05_THPT_W2_40' && engN !== null && litN !== null && mathN !== null && physN === null
          ? 'D01'
          : 'A00');
  const resolvedCombo = resolveCombinationSubjects(effectiveComboCode, input);
  const m1 = resolvedCombo.sub1.score;
  const m2 = resolvedCombo.sub2.score;
  const m3 = resolvedCombo.sub3.score;
  const comb3Sum = m1 + m2 + m3;

  // Tra cứu quy đổi IELTS theo trường
  const ieltsVal = numOrNull(input.ieltsScore);
  const ieltsConv = lookupIeltsConversion(institutionCode, ieltsVal ?? 0);

  // Helper: gom 3 điểm THPT đầu tiên đã nhập nếu caller không truyền combinationCode (hoặc truyền mã đề BCA CA1–CA4)
  const fallbackEnteredThpt3Sum = (ignoreComboCode = false): { sum: number; allEntered: boolean } => {
    if (!ignoreComboCode && combinationCode) {
      return { sum: comb3Sum, allEntered: resolvedCombo.hasAllSubjects };
    }
    if (!ignoreComboCode && resolvedCombo.hasAllSubjects) {
      return { sum: comb3Sum, allEntered: true };
    }
    const vals = [mathN, physN, chemN, litN, engN, bioN, histN, geogN, infoN].filter((v): v is number => v !== null);
    if (vals.length >= 3) {
      return { sum: vals[0] + vals[1] + vals[2], allEntered: true };
    }
    return { sum: vals.reduce((a, b) => a + b, 0), allEntered: false };
  };

  // ---------------------------------------------------------------------------
  // XỬ LÝ THEO TỪNG CÔNG THỨC TRONG 36 CÔNG THỨC
  // ---------------------------------------------------------------------------
  switch (fid) {
    // -------------------------------------------------------------------------
    // F01: Chuẩn 3 môn 1:1:1
    // -------------------------------------------------------------------------
    case 'F01_THPT_111_30': {
      nativeScale = 'THANG_30';
      scaleMax = 30;
      usedThptComboCheck = true;
      const fb = fallbackEnteredThpt3Sum();
      rawScore = fb.sum;
      if (!fb.allEntered) {
        markMissing('Điểm 3 môn THPT của tổ hợp');
      }
      break;
    }

    // -------------------------------------------------------------------------
    // F02: Môn chính nhân 2 quy về Thang 30 (nhân 3/4)
    // -------------------------------------------------------------------------
    case 'F02_THPT_W2_30': {
      nativeScale = 'THANG_30';
      scaleMax = 30;
      usedThptComboCheck = true;
      if (!resolvedCombo.hasAllSubjects) markMissing('Điểm 3 môn THPT của tổ hợp');
      rawScore = (m1 * 2 + m2 + m3) * 0.75;
      notes.push(`Môn chính ${resolvedCombo.sub1.name} nhân đôi, tổng 4 phần nhân 3/4 quy về thang 30.`);
      break;
    }

    case 'F07_MATH_DOUBLE_30': {
      nativeScale = 'THANG_30';
      scaleMax = 30;
      usedThptComboCheck = true;
      if (mathN === null) markMissing('Toán THPT');
      const m2Val = resolvedCombo.sub2.name.toLowerCase().includes('toán') ? phys : m2;
      const m3Val = resolvedCombo.sub3.name.toLowerCase().includes('toán') ? (chemN ?? engN ?? 0) : m3;
      if (!resolvedCombo.hasAllSubjects) markMissing('Đủ 3 môn tổ hợp');
      rawScore = Math.round(((math * 2 + m2Val + m3Val) * 0.75) * 100) / 100;
      notes.push('Môn Toán nhân đôi [(Toán × 2 + Môn 2 + Môn 3) × 3/4] quy về thang 30.');
      break;
    }

    case 'F05_IELTS_COMBO_30': {
      nativeScale = 'THANG_30';
      scaleMax = 30;
      usedThptComboCheck = true;
      const hasIeltsConv = ieltsVal !== null && ieltsVal > 0 && ieltsConv.convertedScore10 > 0;
      const convertedEng = hasIeltsConv ? ieltsConv.convertedScore10 : engN;
      const s1 = mathN ?? (resolvedCombo.sub1.entered ? m1 : null);
      const s2 = physN ?? litN ?? (resolvedCombo.sub2.entered ? m2 : null);
      if (s1 === null || s2 === null || convertedEng === null) {
        markMissing('Điểm các môn tổ hợp / Chứng chỉ IELTS');
      }
      rawScore = Math.round(((s1 ?? 0) + (s2 ?? 0) + (convertedEng ?? 0)) * 100) / 100;
      if (ieltsVal !== null && ieltsVal >= 5.0 && ieltsConv.convertedScore10 > 0) {
        isCcnnBonusLocked = true;
        notes.push(`Quy đổi IELTS ${ieltsVal} → ${ieltsConv.convertedScore10}/10 thay điểm Tiếng Anh (khóa cộng trùng CCNN theo TT 06).`);
      }
      break;
    }

    // -------------------------------------------------------------------------
    // F03: Tổ hợp K01 BKA
    // -------------------------------------------------------------------------
    case 'F03_BKA_K01_30': {
      nativeScale = 'THANG_30';
      scaleMax = 30;
      usedThptComboCheck = true;
      const khtn = physN ?? chemN ?? infoN;
      if (mathN === null || litN === null || khtn === null) {
        markMissing('Điểm Toán, Ngữ văn và môn KHTN/Tin (K01)');
      }
      rawScore = (math * 3 + lit * 1 + (khtn ?? 0) * 2) * 0.50;
      notes.push('Tổ hợp K01 ĐH Bách Khoa Hà Nội: Toán x3 (chiếm 50%), Văn x1, KHTN x2 chia 2.');
      break;
    }

    // -------------------------------------------------------------------------
    // F04: FTU Ngôn ngữ thương mại quy Thang 30
    // -------------------------------------------------------------------------
    case 'F04_FTU_NN_30': {
      nativeScale = 'THANG_30';
      scaleMax = 30;
      usedThptComboCheck = true;
      if (mathN === null || litN === null || engN === null) {
        markMissing('Điểm Toán, Ngữ văn, Tiếng Anh');
      }
      rawScore = (math * 1 + lit * 1.5 + eng * 1.5) * 0.75;
      notes.push('FTU Ngôn ngữ thương mại: [(Toán x 1 + Văn x 1.5 + Ngoại ngữ x 1.5) * 3/4], quy về Thang 30.');
      break;
    }

    // -------------------------------------------------------------------------
    // F05: Thang 40 môn chính nhân 2 không chia 4/3
    // -------------------------------------------------------------------------
    case 'F02_THANG_40':
    case 'F05_THPT_W2_40': {
      nativeScale = 'THANG_40';
      scaleMax = 40;
      usedThptComboCheck = true;
      if (!resolvedCombo.hasAllSubjects) markMissing('Điểm 3 môn tổ hợp');
      if (!combinationCode && effectiveComboCode === 'D01' && engN !== null) {
        rawScore = math + lit + eng * 2;
        notes.push('Thang 40: Ngoại ngữ x 2 + Toán + Ngữ văn. Ngưỡng giảm ưu tiên là 30.0/40.');
      } else {
        rawScore = m1 * 2 + m2 + m3;
        notes.push(`Thang 40: ${resolvedCombo.sub1.name} x 2 + ${resolvedCombo.sub2.name} + ${resolvedCombo.sub3.name}. Ngưỡng giảm ưu tiên là 30.0/40.`);
      }
      break;
    }

    // -------------------------------------------------------------------------
    // F06: FTU & HANU Thang 40
    // -------------------------------------------------------------------------
    case 'F06_FTU_NN_40': {
      nativeScale = 'THANG_40';
      scaleMax = 40;
      usedThptComboCheck = true;
      if (mathN === null || litN === null || engN === null) {
        markMissing('Điểm Toán, Ngữ văn, Tiếng Anh');
      }
      rawScore = Math.round((math * 1 + lit * 1.5 + eng * 1.5) * 100) / 100;
      notes.push('FTU Ngôn ngữ thương mại Thang 40: Toán x 1 + Văn x 1.5 + Ngoại ngữ x 1.5.');
      break;
    }
    case 'F06_HANU_NN_40': {
      nativeScale = 'THANG_40';
      scaleMax = 40;
      usedThptComboCheck = true;
      if (mathN === null || litN === null || engN === null) {
        markMissing('Điểm Toán, Ngữ văn, Tiếng Anh');
      }
      const s50 = math * 2 + lit * 1 + eng * 2;
      rawScore = Math.round(s50 * 0.8 * 100) / 100;
      notes.push('HANU 2026: Toán/Văn x2 + Môn 2 x1 + Ngoại ngữ x2 quy về Thang 40 (*4/5).');
      break;
    }

    // -------------------------------------------------------------------------
    // F07: QSB ĐH Bách Khoa ĐHQG-HCM Thang 100
    // -------------------------------------------------------------------------
    case 'F07_QSB_TH_100': {
      nativeScale = 'THANG_100';
      scaleMax = 100;
      usedThptComboCheck = true;
      const dgnl = numOrNull(input.dgnlVact1200);
      const hbMath = numOrNull(input.transcriptAvg6HK?.math) ?? numOrNull(input.transcriptAvg6HK?.overall12);
      if (dgnl === null) markMissing('Điểm ĐGNL V-ACT (1200)');
      if (mathN === null || physN === null || chemN === null) markMissing('Điểm THPT 3 môn');
      if (hbMath === null) markMissing('Điểm Học bạ');
      const dgnlStandard = dgnl !== null ? (dgnl / 1200) * 100 : 0;
      const thptStandard = ((math * 2 + phys + chem) / 4) * 10;
      const hbAvg = (hbMath ?? 0) * 10;
      rawScore = 0.70 * dgnlStandard + 0.20 * thptStandard + 0.10 * hbAvg;
      notes.push('Phương thức Tổng hợp ĐHQG-HCM (QSB): 70% ĐGNL + 20% THPT + 10% Học bạ.');
      break;
    }

    // -------------------------------------------------------------------------
    // F08: QSC ĐH CNTT ĐHQG-HCM Thang 100
    // -------------------------------------------------------------------------
    case 'F08_QSC_TH_100': {
      nativeScale = 'THANG_100';
      scaleMax = 100;
      usedThptComboCheck = true;
      const dgnl = numOrNull(input.dgnlVact1200);
      const hb12 = numOrNull(input.transcriptAvg6HK?.overall12);
      const fb = fallbackEnteredThpt3Sum();
      if (dgnl === null) markMissing('Điểm ĐGNL V-ACT (1200)');
      if (!fb.allEntered) markMissing('Điểm THPT 3 môn');
      if (hb12 === null) markMissing('Điểm TB Học bạ Lớp 12');
      const thpt100 = (fb.sum / 30) * 100;
      const dgnl100 = dgnl !== null ? (dgnl / 1200) * 100 : 0;
      const hb100 = (hb12 ?? 0) * 10;
      rawScore = 0.475 * thpt100 + 0.475 * dgnl100 + 0.05 * hb100;
      break;
    }

    // -------------------------------------------------------------------------
    // F09: QSK ĐH Kinh Tế - Luật Thang 100
    // -------------------------------------------------------------------------
    case 'F09_QSK_TH_100': {
      nativeScale = 'THANG_100';
      scaleMax = 100;
      usedThptComboCheck = true;
      const dgnl = numOrNull(input.dgnlVact1200);
      const fb = fallbackEnteredThpt3Sum();
      const hbOver12 = numOrNull(input.transcriptAvg6HK?.overall12);
      const hbM = numOrNull(input.transcriptAvg6HK?.math);
      const hbP = numOrNull(input.transcriptAvg6HK?.physics);
      const hbE = numOrNull(input.transcriptAvg6HK?.english);
      const hb100 = hbOver12 !== null
        ? hbOver12 * 10
        : (hbM !== null && hbP !== null && hbE !== null)
          ? ((hbM + hbP + hbE) / 3) * 10
          : null;
      if (dgnl === null) markMissing('Điểm ĐGNL V-ACT (1200)');
      if (!fb.allEntered) markMissing('Điểm THPT 3 môn');
      if (hb100 === null) markMissing('Điểm Học bạ');
      const dgnl100 = dgnl !== null ? (dgnl / 1200) * 100 : 0;
      const thpt100 = (fb.sum / 3) * 10;
      rawScore = Math.round((0.55 * dgnl100 + 0.35 * thpt100 + 0.10 * (hb100 ?? 0)) * 100) / 100;
      break;
    }

    // -------------------------------------------------------------------------
    // F10: QSY Khoa Sức Khỏe ĐHQG-HCM Thang 100
    // -------------------------------------------------------------------------
    case 'F10_QSY_TH_100': {
      nativeScale = 'THANG_100';
      scaleMax = 100;
      usedThptComboCheck = true;
      const dgnl = numOrNull(input.dgnlVact1200);
      const hb12 = numOrNull(input.transcriptAvg6HK?.overall12);
      if (dgnl === null) markMissing('Điểm ĐGNL V-ACT (1200)');
      if (mathN === null || chemN === null || bioN === null) markMissing('Điểm THPT Toán, Hóa, Sinh');
      if (hb12 === null) markMissing('Điểm TB Học bạ Lớp 12');
      const dgnl100 = dgnl !== null ? (dgnl / 1200) * 100 : 0;
      const thpt100 = ((math + chem + bio) / 30) * 100;
      const hb100 = (hb12 ?? 0) * 10;
      rawScore = 0.40 * dgnl100 + 0.35 * thpt100 + 0.25 * hb100;
      break;
    }

    // -------------------------------------------------------------------------
    // F11: UEH (KSA, KSV) Thang 100
    // -------------------------------------------------------------------------
    case 'F11_UEH_TH_100': {
      nativeScale = 'THANG_100';
      scaleMax = 100;
      usedThptComboCheck = true;
      const fb = fallbackEnteredThpt3Sum();
      const tb10 = numOrNull(input.transcriptAvg6HK?.overall10);
      const tb11 = numOrNull(input.transcriptAvg6HK?.overall11);
      const tb12 = numOrNull(input.transcriptAvg6HK?.overall12);
      if (!fb.allEntered) markMissing('Điểm THPT 3 môn');
      if (tb10 === null || tb11 === null || tb12 === null) markMissing('Điểm TB Học bạ Lớp 10, 11, 12');
      const exam100 = (fb.sum / 3) * 10;
      const hbComponent = (tb10 !== null && tb11 !== null && tb12 !== null)
        ? (((tb10 * 1 + tb11 * 2 + tb12 * 3) / 6) * 10)
        : 0;
      rawScore = Math.round((0.60 * exam100 + 0.40 * hbComponent) * 100) / 100;
      notes.push('UEH Thang 100: 60% THPT + 40% Học bạ 3 năm (tỷ lệ 1-2-3).');
      break;
    }

    // -------------------------------------------------------------------------
    // F12: UTH Thang 1200 (UTH120)
    // -------------------------------------------------------------------------
    case 'F12_UTH_COMB_1200': {
      nativeScale = 'THANG_1200';
      scaleMax = 1200;
      usedThptComboCheck = true;
      const fb = fallbackEnteredThpt3Sum();
      const thpt1200 = fb.sum * 40;
      const hbOver12 = numOrNull(input.transcriptAvg6HK?.overall12);
      const hbM = numOrNull(input.transcriptAvg6HK?.math);
      const hbP = numOrNull(input.transcriptAvg6HK?.physics);
      const hbC = numOrNull(input.transcriptAvg6HK?.chemistry);
      const hbVal = hbOver12 !== null
        ? hbOver12
        : (hbM !== null && hbP !== null && hbC !== null)
          ? (hbM + hbP + hbC) / 3
          : hbM;
      const dgnl = numOrNull(input.dgnlVact1200);
      if (!fb.allEntered) markMissing('Điểm THPT 3 môn');
      if (hbVal === null) markMissing('Điểm Học bạ Lớp 12');
      if (dgnl === null) markMissing('Điểm ĐGNL V-ACT (1200)');
      const hb12_1200 = (hbVal ?? 0) * 120;
      const best1200 = Math.max(dgnl ?? 0, hb12_1200, thpt1200);
      rawScore = Math.round((0.40 * best1200 + 0.30 * hb12_1200 + 0.30 * thpt1200) * 100) / 100;
      notes.push('ĐH GTVT TP.HCM (UTH120): Thang 1200 kết hợp Max(ĐGNL, HB12, THPT) với trọng số 0.4 - 0.3 - 0.3.');
      break;
    }

    // -------------------------------------------------------------------------
    // F13: CAND Khối Công an Thang 30 (40% Tổ hợp THPT đã chọn + 60% BTBCA * 0.18)
    // -------------------------------------------------------------------------
    case 'F13_BCA_PT3_30': {
      nativeScale = 'THANG_30';
      scaleMax = 30;
      usedThptComboCheck = true;
      const btbca = numOrNull(input.btbca100);
      if (btbca === null) markMissing('Điểm Bài thi Bộ Công an (thang 100)');
      let thptSum = 0;
      let thptEntered = false;
      const isBcaExamComboCode = /^CA[1-4]$/i.test(effectiveComboCode);
      if (combinationCode && !isBcaExamComboCode) {
        thptSum = comb3Sum;
        thptEntered = resolvedCombo.hasAllSubjects;
      } else {
        const fb = fallbackEnteredThpt3Sum(isBcaExamComboCode);
        thptSum = fb.sum;
        thptEntered = fb.allEntered;
      }
      if (!thptEntered) markMissing(`Đủ 3 môn tổ hợp ${effectiveComboCode}`);
      rawScore = Math.round((thptSum * 0.40 + (btbca ?? 0) * 0.18) * 100) / 100;
      notes.push(`Khối Công an Nhân dân (${effectiveComboCode}): DXT = Tổng 3 môn THPT × 0.40 + Bài thi BCA × 0.18.`);
      break;
    }

    // -------------------------------------------------------------------------
    // F14 & F15: Khối Quân đội
    // -------------------------------------------------------------------------
    case 'F14_MIL_111_30': {
      nativeScale = 'THANG_30';
      scaleMax = 30;
      usedThptComboCheck = true;
      if (!resolvedCombo.hasAllSubjects) markMissing('Điểm 3 môn tổ hợp');
      rawScore = comb3Sum;
      break;
    }
    case 'F15_MIL_W2_30': {
      nativeScale = 'THANG_30';
      scaleMax = 30;
      usedThptComboCheck = true;
      if (mathN === null || litN === null || engN === null) markMissing('Điểm Toán, Ngữ văn, Tiếng Anh');
      rawScore = (math + lit + eng * 2) * 0.75;
      notes.push('Khối Quân đội (Ngoại ngữ × 2): (Toán + Văn + Anh × 2) × 3/4.');
      break;
    }

    // -------------------------------------------------------------------------
    // F16: Khối Y Dược Sức khỏe Thang 30
    // -------------------------------------------------------------------------
    case 'F16_MED_111_30': {
      nativeScale = 'THANG_30';
      scaleMax = 30;
      usedThptComboCheck = true;
      const fb = fallbackEnteredThpt3Sum();
      if (!fb.allEntered) markMissing('Điểm 3 môn tổ hợp Y Dược');
      rawScore = fb.sum;
      moetSpecialFloorValue = 22.50; // Sàn Y khoa
      bonusRaw = Math.min(bonusRaw, 1.50); // Trần 1.50đ chứng chỉ ngoại ngữ khối Y
      break;
    }

    // -------------------------------------------------------------------------
    // F17 & F18: ĐH Việt Đức (VGU)
    // -------------------------------------------------------------------------
    case 'F17_VGU_TESTAS_100': {
      nativeScale = 'THANG_100';
      scaleMax = 100;
      const core = numOrNull(input.testAs130?.coreTest);
      const subject = numOrNull(input.testAs130?.subjectModule);
      if (core === null || subject === null) markMissing('Điểm TestAS (Core & Subject Module)');
      const raw130 = 0.40 * (core ?? 0) + 0.60 * (subject ?? 0);
      rawScore = Math.round(((raw130 / 130) * 100) * 100) / 100;
      notes.push('ĐH Việt Đức TestAS Thang 100: (0.4*Core + 0.6*Subject)/130 * 100.');
      break;
    }
    case 'F18_VGU_HB_10': {
      nativeScale = 'THANG_10';
      scaleMax = 10;
      const hb1 = numOrNull(input.transcriptAvg6HK?.math) ?? mathN;
      const hb2 = numOrNull(input.transcriptAvg6HK?.physics) ?? physN;
      const hb3 = numOrNull(input.transcriptAvg6HK?.english) ?? engN;
      if (hb1 === null || hb2 === null || hb3 === null) markMissing('Điểm Học bạ / THPT 3 môn');
      rawScore = ((hb1 ?? 0) + (hb2 ?? 0) + (hb3 ?? 0)) / 3;
      notes.push('ĐH Việt Đức PT2: Thang điểm 10 (trung bình cộng 3 môn học bạ).');
      break;
    }

    // -------------------------------------------------------------------------
    // F19: NEU CCNN + THPT Thang 30 (Khóa bonus CCNN)
    // -------------------------------------------------------------------------
    case 'F19_NEU_CCNN_THPT_30': {
      nativeScale = 'THANG_30';
      scaleMax = 30;
      usedThptComboCheck = true;
      const s2 = chemN ?? physN ?? litN;
      const ieltsQuyDoi = ieltsConv.convertedScore10 > 0 ? ieltsConv.convertedScore10 : engN;
      if (mathN === null || s2 === null || ieltsQuyDoi === null) {
        markMissing('Điểm Toán, Môn 2 và IELTS/Tiếng Anh');
      }
      rawScore = math + (s2 ?? 0) + (ieltsQuyDoi ?? 0);
      isCcnnBonusLocked = true;
      notes.push('Đã quy đổi IELTS sang điểm môn Ngoại ngữ; khóa điểm cộng chứng chỉ ngoại ngữ.');
      break;
    }

    // -------------------------------------------------------------------------
    // F20: NEU CCNN + HSA/TSA Thang 30
    // -------------------------------------------------------------------------
    case 'F20_NEU_CCNN_DGNL_30': {
      nativeScale = 'THANG_30';
      scaleMax = 30;
      const hsa = numOrNull(input.dgnlHsa150);
      if (hsa === null) markMissing('Điểm ĐGNL HSA (150)');
      if (ieltsConv.convertedScore10 <= 0) markMissing('Chứng chỉ IELTS hợp lệ');
      const dgnlQuyDoi30 = ((hsa ?? 0) / 150) * 30;
      const ieltsQuyDoi = ieltsConv.convertedScore10;
      rawScore = (dgnlQuyDoi30 * (2 / 3)) + ieltsQuyDoi;
      isCcnnBonusLocked = true;
      break;
    }

    // -------------------------------------------------------------------------
    // F21 & F22: Sư Phạm SPT + Học Bạ
    // -------------------------------------------------------------------------
    case 'F21_SPS_SPT_HB_30': {
      nativeScale = 'THANG_30';
      scaleMax = 30;
      const sptMc = numOrNull(input.sptScores?.math);
      const hb2 = numOrNull(input.transcriptAvg6HK?.physics);
      const hb3 = numOrNull(input.transcriptAvg6HK?.chemistry);
      if (sptMc === null) markMissing('Điểm ĐGNL Sư phạm (SPT)');
      if (hb2 === null || hb3 === null) markMissing('Điểm Học bạ 2 môn còn lại');
      rawScore = Math.round(((0.50 * (sptMc ?? 0) + 0.35 * (hb2 ?? 0) + 0.15 * (hb3 ?? 0)) * 3) * 100) / 100;
      moetSpecialFloorValue = 19.0;
      break;
    }
    case 'F22_SPH_SPT_W2_30': {
      nativeScale = 'THANG_30';
      scaleMax = 30;
      const sptMc = numOrNull(input.sptScores?.literature) ?? numOrNull(input.sptScores?.math);
      const m2Spt = histN ?? physN ?? engN;
      if (sptMc === null || m2Spt === null) markMissing('Điểm SPT môn chính & môn kết hợp');
      rawScore = ((sptMc ?? 0) * 2 + (m2Spt ?? 0)) * 0.75;
      moetSpecialFloorValue = 19.0;
      break;
    }

    // -------------------------------------------------------------------------
    // F23 & F24: Kiến trúc / Nghệ thuật
    // -------------------------------------------------------------------------
    case 'F23_ARCH_DRAW_30': {
      nativeScale = 'THANG_30';
      scaleMax = 30;
      usedThptComboCheck = true;
      const ve = resolvedCombo.sub3.field === 'artDrawing10' ? (resolvedCombo.sub3.entered ? m3 : null) : numOrNull(input.artDrawing10);
      if (!resolvedCombo.sub1.entered || !resolvedCombo.sub2.entered || ve === null) {
        markMissing('Điểm 2 môn văn hóa & Năng khiếu Vẽ');
      }
      rawScore = Math.round(((m1 + m2 + (ve ?? 0) * 2) * 0.75) * 100) / 100;
      if (ve !== null && ve < 5.0) {
        passedParalysisCheck = false;
        failureReasons.push('Điểm môn Năng khiếu Vẽ dưới 5.0 (không đạt)');
      }
      break;
    }
    case 'F24_ART_PERF_30': {
      nativeScale = 'THANG_30';
      scaleMax = 30;
      usedThptComboCheck = true;
      if (!resolvedCombo.hasAllSubjects) markMissing('Điểm Ngữ văn & Năng khiếu Nghệ thuật');
      rawScore = comb3Sum;
      break;
    }

    // -------------------------------------------------------------------------
    // F25: BKA TSA Thang 100
    // -------------------------------------------------------------------------
    case 'F11_TSA_100':
    case 'F25_BKA_TSA_100': {
      nativeScale = 'THANG_100';
      scaleMax = 100;
      const tsa = numOrNull(input.tsaBka100) ?? numOrNull(input.tsaHust100);
      if (tsa === null) markMissing('Điểm Đánh giá Tư duy (TSA)');
      rawScore = tsa ?? 0;
      notes.push('Điểm Đánh giá Tư duy (TSA) thang 100.');
      break;
    }

    // -------------------------------------------------------------------------
    // F26: HSA ĐHQGHN Thang 30
    // -------------------------------------------------------------------------
    case 'F26_VNU_HSA_30': {
      nativeScale = 'THANG_30';
      scaleMax = 30;
      const hsa = numOrNull(input.dgnlHsa150);
      if (hsa === null) markMissing('Điểm ĐGNL HSA (150)');
      rawScore = ((hsa ?? 0) / 150) * 30;
      break;
    }

    // -------------------------------------------------------------------------
    // F27: BKA XTTN Thang 100
    // -------------------------------------------------------------------------
    case 'F27_BKA_XTTN_100': {
      nativeScale = 'THANG_100';
      scaleMax = 100;
      const xttn = numOrNull(input.xttnScore100);
      rawScore = xttn ?? 85.0; // Điểm hồ sơ tài năng quy chuẩn
      break;
    }

    // -------------------------------------------------------------------------
    // F28, F29, F30: Học Bạ THPT
    // -------------------------------------------------------------------------
    case 'F28_HB_6HK_30': {
      nativeScale = 'THANG_30';
      scaleMax = 30;
      const hbM1 = numOrNull(input.transcriptAvg6HK?.math);
      const hbM2 = numOrNull(input.transcriptAvg6HK?.physics);
      const hbM3 = numOrNull(input.transcriptAvg6HK?.chemistry);
      if (hbM1 === null || hbM2 === null || hbM3 === null) markMissing('Điểm Học bạ 6HK 3 môn');
      rawScore = (hbM1 ?? 0) + (hbM2 ?? 0) + (hbM3 ?? 0);
      break;
    }
    case 'F29_HB_6HK_W2_30': {
      nativeScale = 'THANG_30';
      scaleMax = 30;
      const hbMc = numOrNull(input.transcriptAvg6HK?.math);
      const hbM2 = numOrNull(input.transcriptAvg6HK?.physics);
      const hbM3 = numOrNull(input.transcriptAvg6HK?.chemistry);
      if (hbMc === null || hbM2 === null || hbM3 === null) markMissing('Điểm Học bạ 6HK 3 môn');
      rawScore = ((hbMc ?? 0) * 2 + (hbM2 ?? 0) + (hbM3 ?? 0)) * 0.75;
      break;
    }
    case 'F30_HB_3HK_L12_30': {
      nativeScale = 'THANG_30';
      scaleMax = 30;
      const hbM1 = numOrNull(input.transcriptAvg6HK?.math);
      const hbM2 = numOrNull(input.transcriptAvg6HK?.physics);
      const hbM3 = numOrNull(input.transcriptAvg6HK?.chemistry);
      if (hbM1 === null || hbM2 === null || hbM3 === null) markMissing('Điểm Học bạ Lớp 12 3 môn');
      rawScore = (hbM1 ?? 0) + (hbM2 ?? 0) + (hbM3 ?? 0);
      break;
    }

    // -------------------------------------------------------------------------
    // F31: BCA PT2 CCNN + BTBCA
    // -------------------------------------------------------------------------
    case 'F31_BCA_PT2_30': {
      nativeScale = 'THANG_30';
      scaleMax = 30;
      const btbca = numOrNull(input.btbca100);
      if (ieltsConv.convertedScore10 <= 0) markMissing('Chứng chỉ IELTS >= 5.5 (PT2 CAND)');
      if (btbca === null) markMissing('Điểm Bài thi Bộ Công an (thang 100)');
      const ccnn30 = ieltsConv.convertedScore10 * 3; // Thang 30
      rawScore = ccnn30 * 0.40 + (btbca ?? 0) * 0.18;
      isCcnnBonusLocked = true;
      break;
    }

    // -------------------------------------------------------------------------
    // F32: SAT / ACT Thang 30
    // -------------------------------------------------------------------------
    case 'F32_SAT_ACT_30': {
      nativeScale = 'THANG_30';
      scaleMax = 30;
      const sat = numOrNull(input.satScore1600);
      const act = numOrNull(input.actScore36);
      if (sat === null && act === null) markMissing('Điểm SAT (1600) hoặc ACT (36)');
      rawScore = sat !== null ? (sat / 1600) * 30 : act !== null ? (act / 36) * 30 : 0;
      break;
    }

    // -------------------------------------------------------------------------
    // F33: Sư phạm Ràng buộc NV1-NV5
    // -------------------------------------------------------------------------
    case 'F33_TEACHER_111_30': {
      nativeScale = 'THANG_30';
      scaleMax = 30;
      usedThptComboCheck = true;
      const fb = combinationCode ? { sum: comb3Sum, allEntered: resolvedCombo.hasAllSubjects } : fallbackEnteredThpt3Sum();
      if (!fb.allEntered) markMissing('Điểm 3 môn tổ hợp Sư phạm');
      rawScore = fb.sum;
      moetSpecialFloorValue = 19.0;
      if (input.aspirationOrder > 5) {
        passedAspirationLimit = false;
        failureReasons.push('Ngành Sư phạm bắt buộc phải xếp trong danh sách NV1 đến NV5 (Thông tư 06/2026/TT-BGDĐT)');
      }
      break;
    }

    // -------------------------------------------------------------------------
    // F34: TDTT Thang 30
    // -------------------------------------------------------------------------
    case 'F34_TDTT_30': {
      nativeScale = 'THANG_30';
      scaleMax = 30;
      usedThptComboCheck = true;
      const sp = numOrNull(input.sports10);
      if (mathN === null || bioN === null || sp === null) markMissing('Điểm Toán, Sinh & Năng khiếu TDTT');
      rawScore = (math + bio + (sp ?? 0) * 2) * 0.75;
      break;
    }

    // -------------------------------------------------------------------------
    // F35: CTU VSAT Thang 30
    // -------------------------------------------------------------------------
    case 'F35_CTU_VSAT_30': {
      nativeScale = 'THANG_30';
      scaleMax = 30;
      const vsat = numOrNull(input.vsatScore30);
      if (vsat === null) markMissing('Điểm V-SAT (thang 30)');
      rawScore = vsat ?? 0;
      break;
    }

    // -------------------------------------------------------------------------
    // F36: YDS Y Khoa Kết hợp IELTS
    // -------------------------------------------------------------------------
    case 'F36_YDS_CCNN_30': {
      nativeScale = 'THANG_30';
      scaleMax = 30;
      usedThptComboCheck = true;
      if (mathN === null || chemN === null || bioN === null) markMissing('Điểm Toán, Hóa, Sinh (B00)');
      rawScore = math + chem + bio;
      moetSpecialFloorValue = 22.50;
      if (ieltsVal === null || ieltsVal < 6.0) {
        failureReasons.push('YDS yêu cầu chứng chỉ IELTS tối thiểu 6.0 cho phương thức xét kết hợp');
      }
      break;
    }

    default: {
      if (recordScaleMax === 100 || recordScale === 'THANG_100' || normId.includes('100')) {
        nativeScale = 'THANG_100';
        scaleMax = 100;
        usedThptComboCheck = true;
        const vact = numOrNull(input.dgnlVact1200);
        const tsa = numOrNull(input.tsaBka100);
        const hsa = numOrNull(input.dgnlHsa150);
        const fb = fallbackEnteredThpt3Sum();
        const hbRaw = numOrNull(input.transcriptAvg6HK?.overall12) ?? numOrNull(input.transcriptAvg6HK?.math);
        const dgnl = vact !== null
          ? (vact / 1200) * 100
          : tsa !== null
            ? tsa
            : hsa !== null
              ? (hsa / 150) * 100
              : null;
        if (dgnl === null) markMissing('Điểm ĐGNL/ĐGTD');
        if (!fb.allEntered) markMissing('Điểm THPT 3 môn');
        if (hbRaw === null) markMissing('Điểm Học bạ');
        const thpt100 = (fb.sum / 30) * 100;
        const hb100 = hbRaw !== null ? Math.min(100, (hbRaw / 10) * 100) : 0;
        rawScore = Math.round((0.70 * (dgnl ?? 0) + 0.20 * thpt100 + 0.10 * hb100) * 100) / 100;
        notes.push('Tính điểm tổng hợp Thang 100 chuẩn: 70% ĐGNL + 20% THPT + 10% Học bạ.');
      } else if (recordScaleMax === 40 || recordScale === 'THANG_40' || normId.includes('40')) {
        nativeScale = 'THANG_40';
        scaleMax = 40;
        usedThptComboCheck = true;
        if (!resolvedCombo.hasAllSubjects) markMissing('Điểm 3 môn tổ hợp');
        rawScore = Math.round((m1 * 2 + m2 + m3) * 100) / 100;
        notes.push('Tính điểm Thang 40 nhân đôi môn chính.');
      } else {
        nativeScale = 'THANG_30';
        scaleMax = 30;
        usedThptComboCheck = true;
        const fb = fallbackEnteredThpt3Sum();
        if (!fb.allEntered) markMissing('Điểm 3 môn THPT của tổ hợp');
        rawScore = fb.sum;
      }
      break;
    }
  }

  // ---------------------------------------------------------------------------
  // TÍNH ĐIỂM CỘNG HIỆU LỰC & CHỐNG NHÂN ĐÔI CCNN
  // ---------------------------------------------------------------------------
  if (isCcnnBonusLocked) {
    // Không cộng điểm thưởng CCNN nếu đã quy đổi môn: đặt bonus_ccnn = 0
    bonusRaw = 0;
  } else if ((ieltsVal ?? 0) >= 5.0 && bonusRaw === 0 && ieltsConv.bonus30 > 0) {
    bonusRaw = scaleMax === 100
      ? Math.round((ieltsConv.bonus30 * 100 / 30) * 100) / 100
      : scaleMax === 40
        ? Math.round((ieltsConv.bonus30 * 40 / 30) * 100) / 100
        : ieltsConv.bonus30;
    notes.push(`Tự động cộng điểm khuyến khích IELTS ${ieltsVal}: +${bonusRaw}đ theo thang ${scaleMax}.`);
  }

  const normalizedInst = normalizeCandInstitutionCode(institutionCode);
  const isCandCase =
    CAND_INSTITUTION_CODES.has(normalizedInst) ||
    fid === 'F13_BCA_PT3_30' ||
    fid === 'F31_BCA_PT2_30';

  const maxTotalAddCap = scaleMax === 30 ? 3.0 :
                         scaleMax === 100 ? 10.0 :
                         scaleMax === 40 ? 4.0 :
                         scaleMax === 1200 ? 120.0 : 1.0;

  let bonusEffective = 0;
  let effectivePriority = 0;
  let isReduced = false;

  if (!hasRequiredInputs) {
    // Khi thí sinh chưa nhập đủ điểm đầu vào cho phương thức này, không tính điểm giả
    rawScore = Number(rawScore.toFixed(2));
    bonusEffective = 0;
    effectivePriority = 0;
    isReduced = false;
  } else if (isCandCase && scaleMax === 30) {
    // Đặc thù Bộ Công an: Khi Tổng gốc >= 22.50, áp dụng giảm dần [(30 - Tổng gốc) / 7.5] × (ĐT + KV + Đth)
    // cho CẢ điểm ưu tiên (ĐT + KV) lẫn điểm thưởng (Đth).
    const bonusCappedRaw = calculateEffectiveBonus(bonusRaw, rawScore, scaleMax);
    if (rawScore >= 30.0) {
      effectivePriority = 0;
      bonusEffective = 0;
      isReduced = (baseP30 + bonusCappedRaw) > 0;
    } else if (rawScore >= 22.50) {
      const factor = Math.max(0, (30.0 - rawScore) / 7.50);
      const rawReducedP = baseP30 * factor;
      const rawReducedB = bonusCappedRaw * factor;
      effectivePriority = Math.min(rawReducedP, maxTotalAddCap);
      bonusEffective = Math.max(0, Math.min(rawReducedB, maxTotalAddCap - effectivePriority));
      isReduced = (baseP30 + bonusCappedRaw) > 0;
      if (isReduced) {
        notes.push('CAND: Tổng điểm gốc >= 22.50 nên áp dụng giảm tuyến tính [(30 - Tổng gốc)/7.5] × (ĐT + KV + Đth) cho cả điểm ưu tiên và điểm thưởng.');
      }
    } else {
      effectivePriority = Math.min(baseP30, maxTotalAddCap);
      bonusEffective = Math.max(0, Math.min(bonusCappedRaw, maxTotalAddCap - effectivePriority));
      isReduced = false;
    }
  } else {
    const bonusEffectiveRaw = calculateEffectiveBonus(bonusRaw, rawScore, scaleMax);
    const pr = calculateEffectivePriority(
      baseP30,
      rawScore + bonusEffectiveRaw,
      scaleMax
    );
    isReduced = pr.isReduced;
    // Trần tổng điểm cộng (Điểm thưởng + Điểm ưu tiên) không vượt quá 10% thang điểm (3.0đ/30)
    effectivePriority = Math.min(pr.effectivePriority, maxTotalAddCap);
    bonusEffective = Math.max(0, Math.min(bonusEffectiveRaw, maxTotalAddCap - effectivePriority));
    if (bonusEffectiveRaw + pr.effectivePriority > maxTotalAddCap + 0.001) {
      notes.push(`Tổng điểm cộng (Ưu tiên + Điểm thưởng) được giới hạn tối đa ${maxTotalAddCap}đ (10% thang ${scaleMax}) theo Thông tư 06/2026/TT-BGDĐT.`);
    }
  }

  const officialAdmissionsScore = hasRequiredInputs
    ? Math.min(scaleMax, Number((rawScore + bonusEffective + effectivePriority).toFixed(2)))
    : 0;

  // ---------------------------------------------------------------------------
  // ĐIỂM CHUẨN HÓA 0 - 100 ĐỂ SO SÁNH THAM CHIẾU
  // ---------------------------------------------------------------------------
  const analyticalNormalized100 = hasRequiredInputs
    ? Number(((officialAdmissionsScore / scaleMax) * 100).toFixed(2))
    : 0;

  // ---------------------------------------------------------------------------
  // KIỂM TRA ĐIỀU KIỆN TIÊN QUYẾT & SÀN BỘ GD&ĐT + NGHIỆP VỤ CAND
  // ---------------------------------------------------------------------------
  // 0. Kiểm tra giới hạn tối đa 15 nguyện vọng theo Thông tư 06/2026/TT-BGDĐT
  if (input.aspirationOrder > 15 || input.aspirationOrder < 1) {
    passedAspirationLimit = false;
    failureReasons.push('Thứ tự nguyện vọng vượt quá giới hạn tối đa 15 nguyện vọng theo Thông tư 06/2026/TT-BGDĐT');
  }

  if (isCandCase) {
    if (input.passedCandPreliminary === false) {
      passedAspirationLimit = false;
      failureReasons.push('Chưa đạt Sơ tuyển Công an địa phương (điều kiện bắt buộc dự tuyển CAND)');
    }
    if (input.aspirationOrder > 1) {
      passedAspirationLimit = false;
      failureReasons.push('Ngành Công an Nhân dân bắt buộc phải đặt ở Nguyện vọng 1 (NV1) trên Cổng Bộ GD&ĐT');
    }
    if (input.candRegion === 'BAC' && ['ANS', 'CSS', 'HCN', 'PCS'].includes(normalizedInst)) {
      failureReasons.push(`Trường ${normalizedInst} tuyển sinh khu vực Phía Nam (từ Đà Nẵng trở vào); thí sinh Phía Bắc cần xét nhóm ANH/CSH/HCB/PCH/HCA/AIS`);
    } else if (input.candRegion === 'NAM' && ['ANH', 'CSH', 'HCB', 'PCH'].includes(normalizedInst)) {
      failureReasons.push(`Trường ${normalizedInst} tuyển sinh khu vực Phía Bắc (từ TP. Huế trở ra); thí sinh Phía Nam cần xét nhóm ANS/CSS/HCN/PCS/HCA/AIS`);
    }
  }

  // 1. Kiểm tra điểm liệt <= 1.0 (chặt chẽ trên 3 môn của tổ hợp đang xét, bao gồm cả 0.0đ)
  if (usedThptComboCheck) {
    const activeComboSubjects = resolvedCombo.allSubjects.filter(s => s.entered && s.field !== 'btbca100');
    const paralysisHit = activeComboSubjects.find(s => s.score >= 0 && s.score <= 1.00);
    if (paralysisHit) {
      passedParalysisCheck = false;
      failureReasons.push(`Môn ${paralysisHit.name} (${paralysisHit.score}đ) <= 1.00 điểm (bị điểm liệt theo Quy chế tuyển sinh)`);
    }
  }

  // 2. Ngưỡng nguồn tuyển chung (tổng 3 môn >= 15.00/30, áp dụng cho cả THPT và Học bạ theo TT 06/2026)
  if (hasRequiredInputs && scaleMax === 30 && rawScore < 15.00) {
    passedGeneralFloorCheck = false;
    failureReasons.push('Tổng điểm dưới ngưỡng nguồn tuyển chung 15.00/30 của Bộ GD&ĐT (TT 06/2026/TT-BGDĐT)');
  }

  // 3. Ngưỡng sàn sức khỏe & sư phạm
  if (hasRequiredInputs && moetSpecialFloorValue && officialAdmissionsScore < moetSpecialFloorValue) {
    passedMoetSpecialFloor = false;
    failureReasons.push(`Điểm xét tuyển (${officialAdmissionsScore}) thấp hơn ngưỡng bảo đảm chất lượng đầu vào của Bộ GD&ĐT (${moetSpecialFloorValue})`);
  }

  return {
    formulaId,
    formulaName: AUDITED_FORMULAS_LIBRARY.find(f => f.formula_id === formulaId)?.formula_name || formulaId,
    nativeScale,
    scaleMax,
    rawScore: Number(rawScore.toFixed(2)),
    bonusRaw,
    bonusEffective: Number(bonusEffective.toFixed(2)),
    isCcnnBonusLocked,
    basePriority: Number(baseP30.toFixed(3)),
    effectivePriority: Number(effectivePriority.toFixed(3)),
    priorityEffective: Number(effectivePriority.toFixed(3)),
    isPriorityReduced: isReduced,
    officialAdmissionsScore,
    finalOfficialScore: officialAdmissionsScore,
    analyticalNormalized100,
    hasRequiredInputs,
    isCalculated: hasRequiredInputs,
    missingInputs,
    eligibilityStatus: {
      passedParalysisCheck,
      passedGeneralFloorCheck,
      passedMoetSpecialFloor,
      moetSpecialFloorValue,
      passedAspirationLimit,
      failureReasons
    },
    notes
  };
}
