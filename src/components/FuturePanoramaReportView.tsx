import React, { useMemo, useState } from 'react';
import {
  Sparkles,
  Briefcase,
  ShieldAlert,
  CheckCircle2,
  MapPin,
  DollarSign,
  Printer,
  RefreshCw,
  Target,
  UserCheck,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import type {
  FuturePanoramaReport,
  GradebookAnalysisSummary
} from '../data/structuredAdmissionsCatalog';

const clipText = (text: string | undefined, maxLen = 120): string => {
  if (!text) return '';
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (cleaned.length <= maxLen) return cleaned;
  const firstSentenceEnd = cleaned.search(/[.!?]\s/);
  if (firstSentenceEnd > 28 && firstSentenceEnd <= maxLen) {
    return cleaned.slice(0, firstSentenceEnd + 1);
  }
  const cut = cleaned.slice(0, maxLen);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 40 ? cut.slice(0, lastSpace) : cut).trim()}…`;
};

interface FuturePanoramaReportViewProps {
  report: FuturePanoramaReport;
  gradebookSummary: GradebookAnalysisSummary;
  isRefreshingAI?: boolean;
  onRefreshWithDeepSeek?: () => void;
  onSelectMajorByName?: (majorName: string) => void;
  onSelectSchoolByCode?: (schoolCode: string) => void;
}

export const FuturePanoramaReportView: React.FC<FuturePanoramaReportViewProps> = ({
  report,
  gradebookSummary,
  isRefreshingAI = false,
  onRefreshWithDeepSeek,
  onSelectMajorByName,
  onSelectSchoolByCode
}) => {
  const [showFullIdentity, setShowFullIdentity] = useState(false);
  const [showFullGradebook, setShowFullGradebook] = useState(false);
  const [tierFilter, setTierFilter] = useState<'all' | 'safe' | 'target' | 'reach'>('all');

  const handlePrintReport = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  const topHollandCodes = useMemo(() => {
    return new Set(
      [...report.identitySection.hollandBreakdown]
        .sort((a, b) => b.score - a.score)
        .slice(0, 2)
        .map((x) => x.code)
    );
  }, [report.identitySection.hollandBreakdown]);

  const mergedUniversityRows = useMemo(() => {
    const safe = report.universityTiers.safeGroup.map((item) => ({
      ...item,
      tier: 'safe' as const,
      tierBadge: '🟢 An toàn',
      badgeClass: 'bg-emerald-950 text-emerald-300 border-emerald-500/40'
    }));
    const target = report.universityTiers.targetGroup.map((item) => ({
      ...item,
      tier: 'target' as const,
      tierBadge: '🟡 Vừa sức',
      badgeClass: 'bg-blue-950 text-blue-300 border-blue-500/40'
    }));
    const reach = report.universityTiers.reachGroup.map((item) => ({
      ...item,
      tier: 'reach' as const,
      tierBadge: '🔴 Thử sức',
      badgeClass: 'bg-purple-950 text-purple-300 border-purple-500/40'
    }));
    const all = [...safe, ...target, ...reach];
    return tierFilter === 'all' ? all : all.filter((r) => r.tier === tierFilter);
  }, [report.universityTiers, tierFilter]);

  return (
    <div className="rounded-3xl border border-cyan-500/40 bg-gradient-to-b from-[#0D1322] via-[#0A0E18] to-[#080B12] p-5 sm:p-7 shadow-2xl space-y-6 text-slate-100">
      {/* HEADER BÁO CÁO TOÀN CẢNH */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-5">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-cyan-950 text-cyan-300 border border-cyan-500/40 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              BỨC TRANH TOÀN CẢNH TƯƠNG LAI 360° &amp; ĐỊNH HƯỚNG NGHỀ NGHIỆP
            </span>
            <span className="text-xs font-mono text-slate-400">
              {report.generatedBy} · Lập ngày {report.reportDate}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            BÁO CÁO TƯ VẤN HƯỚNG NGHIỆP &amp; CHIẾN LƯỢC NGUYỆN VỌNG
          </h2>
          <p className="text-sm text-slate-300">
            Học sinh: <strong className="text-cyan-300 font-bold">{report.studentName}</strong> · Tính cách:{' '}
            <strong className="text-amber-300 font-mono">{report.identitySection.mbtiCode}</strong> · Mật mã Holland:{' '}
            <strong className="text-emerald-300 font-mono">{report.identitySection.hollandCode}</strong> · Tổ hợp mũi nhọn:{' '}
            <strong className="text-blue-300 font-mono">{report.academicSection.comboCode}</strong> · Ngân sách:{' '}
            <strong className="text-white font-mono">{report.budgetLocationSection.annualBudgetMln} triệu/năm</strong> · Địa điểm:{' '}
            <strong className="text-white">{report.budgetLocationSection.locationNames}</strong>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {onRefreshWithDeepSeek && (
            <button
              type="button"
              disabled={isRefreshingAI}
              onClick={onRefreshWithDeepSeek}
              className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-60 text-white text-xs sm:text-sm font-bold flex items-center gap-2 transition-colors cursor-pointer shadow-lg shadow-blue-900/30"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshingAI ? 'animate-spin' : ''}`} />
              <span>{isRefreshingAI ? 'DeepSeek đang phân loại...' : 'Phân tích sâu bằng DeepSeek AI'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={handlePrintReport}
            className="px-4 py-2.5 rounded-xl bg-[#141923] hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs sm:text-sm font-semibold flex items-center gap-2 transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4 text-cyan-400" />
            <span>In / Lưu PDF cho Phụ huynh</span>
          </button>
        </div>
      </div>

      {/* =========================================================================
          PHẦN 1: EM LÀ AI? (TÍNH CÁCH MBTI + MẬT MÃ HOLLAND + ĐÁNH GIÁ BẢN THÂN)
          ========================================================================= */}
      <section className="space-y-3.5">
        <div className="flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400 font-mono font-bold text-sm">
              1
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                Chân dung Tính cách &amp; Năng lực (MBTI × Holland)
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowFullIdentity((v) => !v)}
            className="px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-slate-700 border border-slate-700 text-xs text-cyan-300 font-medium flex items-center gap-1 cursor-pointer shrink-0"
          >
            {showFullIdentity ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            <span>{showFullIdentity ? 'Thu gọn' : 'Xem diễn giải'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
          {/* 1.1 Tính cách MBTI & 1.3 Tự đánh giá */}
          <div className="rounded-2xl bg-[#121723] border border-slate-800 p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <div>
                <span className="text-[11px] font-mono uppercase text-amber-400 font-bold block">
                  MBTI · {report.identitySection.mbtiTitle}
                </span>
              </div>
              <span className="px-2.5 py-0.5 rounded-lg bg-amber-950/70 border border-amber-500/40 text-amber-300 font-mono font-black text-sm">
                {report.identitySection.mbtiCode}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {showFullIdentity
                ? report.identitySection.mbtiExplanation
                : clipText(report.identitySection.mbtiExplanation, 130)}
            </p>

            {/* 1.3 Đánh giá bản thân */}
            <div className="pt-2.5 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              <div className="p-2.5 rounded-xl bg-[#0A0E17] border border-blue-500/30">
                <span className="text-[10px] text-slate-400 block font-mono uppercase">Đam mê</span>
                <strong className="text-blue-300 text-xs block mt-0.5">
                  {report.identitySection.selfAssessment.passion}
                </strong>
              </div>
              <div className="p-2.5 rounded-xl bg-[#0A0E17] border border-emerald-500/30">
                <span className="text-[10px] text-slate-400 block font-mono uppercase">Thế mạnh</span>
                <strong className="text-emerald-300 text-xs block mt-0.5">
                  {report.identitySection.selfAssessment.strength}
                </strong>
              </div>
              <div className="p-2.5 rounded-xl bg-[#0A0E17] border border-amber-500/30">
                <span className="text-[10px] text-slate-400 block font-mono uppercase">Lưu ý</span>
                <strong className="text-amber-300 text-xs block mt-0.5">
                  {report.identitySection.selfAssessment.barrier}
                </strong>
              </div>
            </div>
          </div>

          {/* 1.2 Thanh điểm Mật mã Holland (RIASEC) */}
          <div className="rounded-2xl bg-[#121723] border border-slate-800 p-4 space-y-2.5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <span className="text-[11px] font-mono uppercase text-emerald-400 font-bold">
                Mật mã Holland (RIASEC)
              </span>
              <span className="px-2.5 py-0.5 rounded-lg bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 font-mono font-black text-sm">
                {report.identitySection.hollandCode}
              </span>
            </div>

            <div className="space-y-2">
              {report.identitySection.hollandBreakdown.map((item) => {
                const isTop = topHollandCodes.has(item.code);
                const levelLabel = item.score >= 75 ? 'Rất mạnh' : item.score >= 45 ? 'Khá' : 'Cơ bản';
                const barClass =
                  item.score >= 75
                    ? 'bg-emerald-400'
                    : item.score >= 45
                      ? 'bg-blue-400'
                      : 'bg-slate-500';
                return (
                  <div key={item.code} className="space-y-1">
                    <div className="flex items-center justify-between text-xs gap-2">
                      <span className="font-bold text-white truncate">
                        {item.code} – {item.name.split(' (')[0]}
                      </span>
                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold ${
                            item.score >= 75
                              ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                              : item.score >= 45
                                ? 'bg-blue-950 text-blue-300 border border-blue-500/30'
                                : 'bg-slate-800 text-slate-400'
                          }`}
                        >
                          {item.score} · {levelLabel}
                        </span>
                      </div>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${barClass}`}
                        style={{ width: `${Math.min(100, Math.max(4, item.score))}%` }}
                      />
                    </div>
                    {(isTop || showFullIdentity) && (
                      <p className="text-[11px] text-slate-400 leading-snug">
                        {showFullIdentity ? item.comment : clipText(item.comment, 95)}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 1.4 Nhận định chung (Giao thoa MBTI × Holland) */}
        <div className="rounded-xl bg-gradient-to-r from-blue-950/50 via-indigo-950/40 to-cyan-950/40 border border-cyan-500/40 px-4 py-3 flex items-start gap-2.5">
          <UserCheck className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
            <strong className="text-cyan-300">Giao thoa nổi bật: </strong>
            {showFullIdentity
              ? report.identitySection.synthesisInsight
              : clipText(report.identitySection.synthesisInsight, 155)}
          </p>
        </div>
      </section>

      {/* =========================================================================
          PHẦN 2: NGÀNH HỌC PHÙ HỢP & VAI TRÒ NGHỀ NGHIỆP TRONG TƯƠNG LAI
          ========================================================================= */}
      <section className="space-y-3.5">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 font-mono font-bold text-sm">
            2
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white">
              Nhóm Ngành &amp; Vị trí Nghề nghiệp Đề xuất
            </h3>
            <p className="text-xs text-slate-400">
              Khớp theo Holland ({report.identitySection.hollandCode}) &amp; Tính cách ({report.identitySection.mbtiCode})
            </p>
          </div>
        </div>

        {/* Bảng phân nhóm ngành ưu tiên */}
        <div className="rounded-2xl bg-[#121723] border border-slate-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#182032] border-b border-slate-700 text-slate-300 font-mono text-xs">
                  <th className="py-2.5 px-3.5">Nhóm ưu tiên</th>
                  <th className="py-2.5 px-3.5">Ngành đào tạo (bấm để chọn)</th>
                  <th className="py-2.5 px-3.5">Điểm khớp chính</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {report.majorGroups.map((grp, i) => (
                  <tr key={i} className="hover:bg-slate-800/30">
                    <td className="py-2.5 px-3.5 font-bold text-cyan-300 whitespace-nowrap">
                      {grp.priorityLabel}
                    </td>
                    <td className="py-2.5 px-3.5">
                      <div className="flex flex-wrap gap-1.5">
                        {grp.majors.map((mName) => (
                          <button
                            key={mName}
                            type="button"
                            onClick={() => onSelectMajorByName && onSelectMajorByName(mName)}
                            className="px-2 py-0.5 rounded-md bg-blue-950/70 hover:bg-blue-600 border border-blue-500/40 text-xs font-bold text-white transition-colors cursor-pointer"
                            title="Bấm để chọn nhanh ngành này"
                          >
                            {mName}
                          </button>
                        ))}
                      </div>
                    </td>
                    <td className="py-2.5 px-3.5 text-slate-300 text-xs">
                      {clipText(grp.whyFit, 105)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Các vai trò nghề nghiệp cụ thể dạng micro-tags gọn */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold text-cyan-300 font-mono uppercase tracking-wider flex items-center gap-1.5">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Vị trí việc làm tiêu biểu sau tốt nghiệp</span>
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {report.recommendedCareerRoles.map((role, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-[#121723] border border-slate-800 hover:border-cyan-500/40 p-3.5 space-y-1.5 transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <h5 className="text-sm font-bold text-white leading-snug">{role.roleTitle}</h5>
                  <span className="px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/30 text-[10px] font-mono font-bold shrink-0">
                    #{idx + 1}
                  </span>
                </div>
                <p className="text-xs text-emerald-300/95">
                  <strong>Khớp:</strong> {clipText(role.whyMatchesPersonality, 95)}
                </p>
                <p className="text-xs text-slate-300">
                  <strong>Công việc:</strong> {clipText(role.dailyWorkSnapshot, 95)}
                </p>
                <div className="pt-1 border-t border-slate-800/80 text-[11px] font-mono text-amber-300">
                  <strong>💰 Thu nhập:</strong> {clipText(role.salaryProgression, 105)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          PHẦN 3: BẢNG ĐIỂM HỌC TẬP 6 HỌC KỲ + 2 MÔN TỰ CHỌN & ĐÁNH GIÁ MỨC ĐỘ
          ========================================================================= */}
      <section className="space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-amber-600/20 border border-amber-500/40 flex items-center justify-center text-amber-400 font-mono font-bold text-sm">
              3
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                Năng lực Học tập &amp; Quy đổi Điểm thi THPT
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowFullGradebook((v) => !v)}
            className="px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-slate-700 border border-slate-700 text-xs text-amber-300 font-medium flex items-center gap-1 cursor-pointer print:hidden"
          >
            {showFullGradebook ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            <span>{showFullGradebook ? 'Thu gọn bảng điểm' : 'Mở rộng chi tiết 6 học kỳ'}</span>
          </button>
        </div>

        {/* Hộp nhận xét điểm số & ước tính điểm thi THPT thực tế (đặt lên trên cho dễ quét) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="p-3.5 rounded-xl bg-[#121723] border border-emerald-500/40 space-y-0.5">
            <span className="text-[11px] font-mono text-emerald-400 uppercase font-bold">
              Tổ hợp mũi nhọn ({report.academicSection.comboCode})
            </span>
            <div className="text-lg font-extrabold text-white font-mono">
              TB Lớp 12: {report.academicSection.grade12ComboScore} / 30
            </div>
            <p className="text-xs text-slate-400">{report.academicSection.comboName}</p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#121723] border border-cyan-500/40 space-y-0.5">
            <span className="text-[11px] font-mono text-cyan-400 uppercase font-bold">
              Ước tính Điểm thi THPT
            </span>
            <div className="text-lg font-extrabold text-cyan-300 font-mono">
              {report.academicSection.estimatedExamRange[0]} – {report.academicSection.estimatedExamRange[1]} / 30
            </div>
            <p className="text-xs text-slate-400">Đã hiệu chỉnh độ lệch học bạ → thi thật</p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#121723] border border-amber-500/40 space-y-1">
            <span className="text-[11px] font-mono text-amber-400 uppercase font-bold">
              Nhận xét nhanh
            </span>
            <p className="text-xs text-slate-200 leading-snug">
              {clipText(report.academicSection.growthTrendNote, 95)}
            </p>
            <p className="text-xs text-blue-300/90 leading-snug">
              {clipText(report.academicSection.strongestSubjectsNote, 95)}
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-[#121723] border border-slate-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#182032] border-b border-slate-700 text-slate-300 font-mono text-xs">
                  <th className="py-2 px-3">Môn học</th>
                  {showFullGradebook && (
                    <>
                      <th className="py-2 px-2 text-center">HK1-10</th>
                      <th className="py-2 px-2 text-center">HK2-10</th>
                      <th className="py-2 px-2 text-center">HK1-11</th>
                      <th className="py-2 px-2 text-center">HK2-11</th>
                      <th className="py-2 px-2 text-center">HK1-12</th>
                      <th className="py-2 px-2 text-center">HK2-12</th>
                    </>
                  )}
                  <th className="py-2 px-2.5 text-center text-cyan-300">TB 6 kỳ</th>
                  <th className="py-2 px-2.5 text-center text-emerald-300">TB Lớp 12</th>
                  <th className="py-2 px-3">Xu hướng</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70 font-mono">
                {gradebookSummary.subjectRows
                  .filter((r) => !r.notStudied && r.avg6Semesters !== null)
                  .map((r) => (
                    <tr key={r.key} className="hover:bg-slate-800/30">
                      <td className="py-2 px-3 font-sans font-bold text-white whitespace-nowrap">
                        {r.label}
                        {r.isElective && (
                          <span className="ml-1.5 px-1.5 py-0.5 rounded bg-blue-950 text-blue-300 border border-blue-500/40 text-[10px] font-mono">
                            Tự chọn
                          </span>
                        )}
                      </td>
                      {showFullGradebook && (
                        <>
                          <td className="py-2 px-2 text-center text-slate-300">{r.semesters.hk1_10 ?? '--'}</td>
                          <td className="py-2 px-2 text-center text-slate-300">{r.semesters.hk2_10 ?? '--'}</td>
                          <td className="py-2 px-2 text-center text-slate-300">{r.semesters.hk1_11 ?? '--'}</td>
                          <td className="py-2 px-2 text-center text-slate-300">{r.semesters.hk2_11 ?? '--'}</td>
                          <td className="py-2 px-2 text-center text-white font-semibold">{r.semesters.hk1_12 ?? '--'}</td>
                          <td className="py-2 px-2 text-center text-white font-semibold">{r.semesters.hk2_12 ?? '--'}</td>
                        </>
                      )}
                      <td className="py-2 px-2.5 text-center font-bold text-cyan-300">
                        {r.avg6Semesters !== null ? r.avg6Semesters.toFixed(2) : '--'}
                      </td>
                      <td className="py-2 px-2.5 text-center font-bold text-emerald-300">
                        {r.avgGrade12 !== null ? r.avgGrade12.toFixed(2) : '--'}
                      </td>
                      <td className="py-2 px-3 font-sans text-xs text-slate-300">{r.trendLabel}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* =========================================================================
          PHẦN 4: NGÂN SÁCH & ĐỊA ĐIỂM HỌC TẬP
          ========================================================================= */}
      <section className="space-y-3">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-purple-600/20 border border-purple-500/40 flex items-center justify-center text-purple-400 font-mono font-bold text-sm">
            4
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white">
            Ngân sách ({report.budgetLocationSection.annualBudgetMln} triệu/năm) &amp; Khu vực ({report.budgetLocationSection.locationNames})
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="p-3.5 rounded-xl bg-[#121723] border border-slate-800 space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-300 font-mono uppercase">
              <DollarSign className="w-3.5 h-3.5" />
              <span>Tài chính &amp; Học phí</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {clipText(report.budgetLocationSection.budgetEvaluation, 135)}
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#121723] border border-slate-800 space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-bold text-cyan-300 font-mono uppercase">
              <MapPin className="w-3.5 h-3.5" />
              <span>Môi trường &amp; Thực tập</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {clipText(report.budgetLocationSection.locationComparison, 135)}
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          PHẦN 5: KẾT QUẢ KHẢO SÁT TRƯỜNG, NGÀNH, ĐIỂM CHUẨN, HỌC PHÍ (1 BẢNG + BỘ LỌC TẦNG)
          ========================================================================= */}
      <section className="space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-cyan-600/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 font-mono font-bold text-sm">
              5
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                Phân tầng Trường, Ngành &amp; Chiến lược Nguyện vọng
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            {(
              [
                { id: 'all', label: `Tất cả (${report.universityTiers.safeGroup.length + report.universityTiers.targetGroup.length + report.universityTiers.reachGroup.length})` },
                { id: 'safe', label: `🟢 An toàn (${report.universityTiers.safeGroup.length})` },
                { id: 'target', label: `🟡 Vừa sức (${report.universityTiers.targetGroup.length})` },
                { id: 'reach', label: `🔴 Thử sức (${report.universityTiers.reachGroup.length})` }
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTierFilter(tab.id)}
                className={`px-2.5 py-1 rounded-full font-mono font-bold border transition-colors cursor-pointer ${
                  tierFilter === tab.id
                    ? 'bg-cyan-950 text-cyan-300 border-cyan-400/60'
                    : 'bg-[#121723] text-slate-400 border-slate-700 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Bảng gộp trường & điểm chuẩn */}
        <div className="rounded-2xl border border-slate-800 bg-[#121723] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#182032] border-b border-slate-700 text-slate-300 font-mono text-xs">
                  <th className="py-2.5 px-3">Tầng</th>
                  <th className="py-2.5 px-3">Trường đại học</th>
                  <th className="py-2.5 px-3">Ngành / Chương trình</th>
                  <th className="py-2.5 px-3">Điểm chuẩn</th>
                  <th className="py-2.5 px-3">Học phí/năm</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {mergedUniversityRows.map((item, idx) => (
                  <tr
                    key={`${item.tier}-${item.schoolCode}-${idx}`}
                    onClick={() => onSelectSchoolByCode && onSelectSchoolByCode(item.schoolCode)}
                    className="hover:bg-slate-800/40 cursor-pointer transition-colors"
                  >
                    <td className="py-2.5 px-3 whitespace-nowrap">
                      <span className={`px-2 py-0.5 rounded text-[11px] font-mono font-bold border ${item.badgeClass}`}>
                        {item.tierBadge}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 font-bold text-white">
                      {item.schoolName}{' '}
                      <span className="text-[11px] font-mono text-slate-400">({item.city})</span>
                    </td>
                    <td className="py-2.5 px-3 text-slate-200 font-medium">{item.programName}</td>
                    <td className="py-2.5 px-3 font-mono font-bold text-cyan-300 whitespace-nowrap">
                      {item.benchmarkDisplay}
                    </td>
                    <td className="py-2.5 px-3 text-slate-300 text-xs">{item.tuitionDisplay}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Cảnh báo thu gọn dạng chip */}
        {report.universityTiers.avoidWarnings.length > 0 && (
          <div className="rounded-xl border border-red-500/30 bg-red-950/20 px-3.5 py-2.5 flex flex-wrap items-center gap-2 text-xs">
            <span className="flex items-center gap-1 font-bold text-red-300 shrink-0">
              <ShieldAlert className="w-3.5 h-3.5 text-red-400" />
              Tránh rủi ro kịch trần:
            </span>
            {report.universityTiers.avoidWarnings.map((w, idx) => (
              <span
                key={idx}
                className="px-2 py-0.5 rounded-md bg-red-950/60 border border-red-500/30 text-slate-200"
              >
                <strong className="text-white">{w.schoolAndProgram}</strong> ({w.benchmarkDisplay})
              </span>
            ))}
          </div>
        )}

        {/* 5.5 Bảng Gợi ý Lộ trình Sắp xếp Thứ tự Nguyện vọng */}
        <div className="rounded-2xl bg-[#121723] border border-cyan-500/40 p-4 space-y-2.5">
          <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
            <Target className="w-4 h-4 text-cyan-400" />
            <span>Thứ tự Nguyện vọng Tối ưu (NV1 → NV4)</span>
          </h4>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-mono text-xs">
                  <th className="py-1.5 pr-3">Thứ tự</th>
                  <th className="py-1.5 px-3">Nguyện vọng đề xuất</th>
                  <th className="py-1.5 pl-3">Lý do chính</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {report.preferenceRoadmap.map((nv) => (
                  <tr key={nv.order}>
                    <td className="py-2 pr-3 whitespace-nowrap">
                      <span className="px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/40 font-mono font-bold text-xs">
                        NV {nv.order}
                      </span>
                    </td>
                    <td className="py-2 px-3 font-bold text-white">
                      <span>{nv.targetProgram}</span>{' '}
                      <span className="text-[11px] font-mono text-cyan-400 font-normal">({nv.tierLabel})</span>
                    </td>
                    <td className="py-2 pl-3 text-slate-300 text-xs">{clipText(nv.rationale, 100)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* =========================================================================
          PHẦN 6: LỘ TRÌNH TƯƠNG LAI 5 NĂM & VIỆC NÊN LÀM NGAY
          ========================================================================= */}
      <section className="space-y-3.5">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 font-mono font-bold text-sm">
            6
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white">
            Lộ trình 5 Năm &amp; 3 Việc Làm Ngay
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {report.futureTimeline.map((stage, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-[#121723] border border-slate-800 p-3.5 flex flex-col justify-between space-y-2.5"
            >
              <div className="space-y-1.5">
                <span className="px-2 py-0.5 rounded-full bg-blue-950 text-blue-300 border border-blue-500/30 text-[10px] font-mono font-bold">
                  {stage.phase}
                </span>
                <h4 className="text-xs sm:text-sm font-bold text-white leading-snug">{stage.title}</h4>
                <ul className="space-y-1 text-xs text-slate-300">
                  {stage.actions.slice(0, 2).map((act, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-cyan-400 font-bold">•</span>
                      <span>{clipText(act, 85)}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-2 border-t border-slate-800/80 text-[11px] text-emerald-300 font-medium">
                <strong>🎯 Đích:</strong> {clipText(stage.expectedOutcome, 75)}
              </div>
            </div>
          ))}
        </div>

        {/* Việc nên làm ngay */}
        <div className="rounded-xl bg-emerald-950/30 border border-emerald-500/40 p-4 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-300 font-mono uppercase">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>✅ 3 Việc nên làm ngay:</span>
          </div>
          <ol className="space-y-1 text-xs sm:text-sm text-slate-200 list-decimal pl-5">
            {report.immediateActions.map((act, idx) => (
              <li key={idx} className="leading-snug">
                {clipText(act, 125)}
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
};
