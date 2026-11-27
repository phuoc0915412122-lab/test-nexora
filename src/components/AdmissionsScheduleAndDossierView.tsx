import React, { useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  MapPin,
  FileCheck2,
  Clock,
  AlertCircle,
  CheckSquare,
  Square,
  ExternalLink,
  Search,
  Sparkles,
  RotateCcw
} from 'lucide-react';
import {
  ADMISSIONS_2026_TIMELINE,
  SEPARATE_EXAMS_2026,
  DOSSIER_CHECKLIST_2026,
  type ExamRegion
} from '../data/admissionsSchedule2026';

const STORAGE_KEY_CHECKLIST = 'nexora_dossier_checklist_2026_v1';

export const AdmissionsScheduleAndDossierView: React.FC = () => {
  const [activeSection, setActiveSection] = useState<'timeline' | 'exams' | 'dossier'>('timeline');
  const [timelinePhaseFilter, setTimelinePhaseFilter] = useState<'ALL' | 'TRUOC_THI' | 'SAU_CO_DIEM' | 'NHAP_HOC'>('ALL');
  const [examRegionFilter, setExamRegionFilter] = useState<'ALL' | ExamRegion>('ALL');
  const [examSearch, setExamSearch] = useState('');
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY_CHECKLIST);
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(STORAGE_KEY_CHECKLIST, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage quota issues
    }
  }, [checkedIds]);

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredTimeline = useMemo(() => {
    if (timelinePhaseFilter === 'ALL') return ADMISSIONS_2026_TIMELINE;
    return ADMISSIONS_2026_TIMELINE.filter((m) => m.phase === timelinePhaseFilter);
  }, [timelinePhaseFilter]);

  const filteredExams = useMemo(() => {
    const q = examSearch.trim().toLowerCase();
    return SEPARATE_EXAMS_2026.filter((exam) => {
      const matchRegion =
        examRegionFilter === 'ALL' ||
        exam.regions.includes(examRegionFilter) ||
        exam.regions.includes('TOAN_QUOC');
      if (!matchRegion) return false;
      if (!q) return true;
      return (
        exam.code.toLowerCase().includes(q) ||
        exam.name.toLowerCase().includes(q) ||
        exam.organizer.toLowerCase().includes(q) ||
        exam.rounds.some((r) => r.locations.toLowerCase().includes(q))
      );
    });
  }, [examRegionFilter, examSearch]);

  const dossierGroups = useMemo(() => {
    const groups: { key: string; label: string; items: typeof DOSSIER_CHECKLIST_2026 }[] = [];
    for (const item of DOSSIER_CHECKLIST_2026) {
      let existing = groups.find((g) => g.key === item.group);
      if (!existing) {
        existing = { key: item.group, label: item.groupLabel, items: [] };
        groups.push(existing);
      }
      existing.items.push(item);
    }
    return groups;
  }, []);

  const progressPct = Math.round((checkedIds.length / DOSSIER_CHECKLIST_2026.length) * 100);

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-6 py-6 space-y-6 text-slate-100">
      {/* Header */}
      <div className="rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-[#0F172A] via-[#0B111E] to-[#080B12] p-5 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-cyan-950 text-cyan-300 border border-cyan-500/40">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              CẨM NANG MỐC THỜI GIAN, HỒ SƠ &amp; LỊCH THI RIÊNG 2026
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Không Bỏ Lỡ Hạn Nộp Hồ Sơ &amp; Lịch Thi ĐGNL / V-SAT 2026
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl">
              Tổng hợp đầy đủ lịch tuyển sinh Bộ GD&amp;ĐT 2026, danh mục giấy tờ cần chuẩn bị trong hồ sơ và lịch thi + địa điểm của 7 kỳ thi riêng lớn (V-ACT, HSA, TSA, V-SAT, SPT, H-SCA, Bộ Công An).
            </p>
          </div>
          <div className="rounded-2xl bg-[#12192B] border border-emerald-500/40 px-4 py-3 text-right shrink-0">
            <span className="text-[11px] font-mono text-emerald-400 uppercase block">Tiến độ hồ sơ</span>
            <span className="text-xl font-extrabold text-white font-mono">
              {checkedIds.length}/{DOSSIER_CHECKLIST_2026.length} mục ({progressPct}%)
            </span>
          </div>
        </div>

        {/* 3 Sub-tabs */}
        <div className="flex flex-wrap gap-2 pt-1">
          <button
            type="button"
            onClick={() => setActiveSection('timeline')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 border transition-colors cursor-pointer ${
              activeSection === 'timeline'
                ? 'bg-blue-600 text-white border-blue-400 shadow-lg shadow-blue-900/30'
                : 'bg-[#121723] text-slate-300 border-slate-700 hover:text-white'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>1. Lịch Tuyển Sinh &amp; Hạn Nộp Hồ Sơ ({ADMISSIONS_2026_TIMELINE.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveSection('exams')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 border transition-colors cursor-pointer ${
              activeSection === 'exams'
                ? 'bg-cyan-600 text-white border-cyan-400 shadow-lg shadow-cyan-900/30'
                : 'bg-[#121723] text-slate-300 border-slate-700 hover:text-white'
            }`}
          >
            <MapPin className="w-4 h-4" />
            <span>2. Lịch &amp; Địa Điểm Thi ĐGNL / V-SAT ({SEPARATE_EXAMS_2026.length} kỳ thi)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveSection('dossier')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 border transition-colors cursor-pointer ${
              activeSection === 'dossier'
                ? 'bg-emerald-600 text-white border-emerald-400 shadow-lg shadow-emerald-900/30'
                : 'bg-[#121723] text-slate-300 border-slate-700 hover:text-white'
            }`}
          >
            <FileCheck2 className="w-4 h-4" />
            <span>3. Checklist Hồ Sơ Gồm Những Gì ({checkedIds.length}/{DOSSIER_CHECKLIST_2026.length})</span>
          </button>
        </div>
      </div>

      {/* SECTION 1: TIMELINE */}
      {activeSection === 'timeline' && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5 text-xs">
              {(
                [
                  { id: 'ALL', label: 'Tất cả mốc 2026' },
                  { id: 'TRUOC_THI', label: 'Trước kỳ thi THPT' },
                  { id: 'SAU_CO_DIEM', label: 'Sau có điểm thi' },
                  { id: 'NHAP_HOC', label: 'Lọc ảo & Nhập học' }
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setTimelinePhaseFilter(f.id)}
                  className={`px-3 py-1.5 rounded-full font-mono font-bold border transition-colors cursor-pointer ${
                    timelinePhaseFilter === f.id
                      ? 'bg-blue-950 text-blue-300 border-blue-400/60'
                      : 'bg-[#121723] text-slate-400 border-slate-700 hover:text-white'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <span className="text-xs text-slate-400 font-mono">
              Đánh dấu đỏ = mốc bắt buộc không được trễ hạn
            </span>
          </div>

          <div className="space-y-3">
            {filteredTimeline.map((m) => (
              <div
                key={m.id}
                className={`rounded-2xl border p-4 sm:p-5 transition-colors ${
                  m.isCritical
                    ? 'bg-[#141422] border-amber-500/40'
                    : 'bg-[#111622] border-slate-800'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-lg bg-blue-950 text-blue-300 border border-blue-500/40 text-xs font-mono font-bold flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      {m.dateRange}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[11px] font-mono">
                      {m.phaseLabel}
                    </span>
                    {m.deadlineNote && (
                      <span className="px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-500/40 text-[11px] font-mono font-bold flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {m.deadlineNote}
                      </span>
                    )}
                  </div>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white">{m.title}</h3>
                <p className="text-xs sm:text-sm text-slate-200 mt-1.5 leading-relaxed">
                  <strong className="text-emerald-300">Việc cần làm:</strong> {m.actionRequired}
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  <strong className="text-cyan-300">Nơi nộp / thực hiện:</strong> {m.whereToSubmit}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION 2: EXAMS */}
      {activeSection === 'exams' && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5 text-xs">
              {(
                [
                  { id: 'ALL', label: 'Tất cả khu vực' },
                  { id: 'BAC', label: 'Miền Bắc' },
                  { id: 'TRUNG', label: 'Miền Trung – Tây Nguyên' },
                  { id: 'NAM', label: 'Miền Nam' }
                ] as const
              ).map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setExamRegionFilter(r.id)}
                  className={`px-3 py-1.5 rounded-full font-mono font-bold border transition-colors cursor-pointer ${
                    examRegionFilter === r.id
                      ? 'bg-cyan-950 text-cyan-300 border-cyan-400/60'
                      : 'bg-[#121723] text-slate-400 border-slate-700 hover:text-white'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={examSearch}
                onChange={(e) => setExamSearch(e.target.value)}
                placeholder="Tìm kỳ thi hoặc tỉnh/thành (VD: Cần Thơ, V-SAT)…"
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#121723] border border-slate-700 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          <div className="space-y-4">
            {filteredExams.map((exam) => (
              <div
                key={exam.id}
                className="rounded-2xl border border-slate-800 bg-[#121723] p-4 sm:p-5 space-y-3.5"
              >
                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-800 pb-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-md bg-cyan-950 text-cyan-300 border border-cyan-500/40 text-xs font-mono font-bold">
                        {exam.code}
                      </span>
                      <span className="text-xs text-slate-400 font-mono">{exam.regionLabel}</span>
                    </div>
                    <h3 className="text-lg font-bold text-white mt-1">{exam.name}</h3>
                    <p className="text-xs text-slate-300 mt-0.5">
                      Đơn vị tổ chức: <strong className="text-white">{exam.organizer}</strong> · {exam.formatAndScale}
                    </p>
                  </div>
                  {exam.officialPortal.startsWith('http') ? (
                    <a
                      href={exam.officialPortal}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-lg bg-blue-950/70 hover:bg-blue-600 border border-blue-500/40 text-xs font-bold text-blue-200 hover:text-white flex items-center gap-1.5 transition-colors shrink-0"
                    >
                      <span>Cổng đăng ký</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="px-3 py-1.5 rounded-lg bg-slate-800 text-xs text-slate-300 font-mono">
                      {exam.officialPortal}
                    </span>
                  )}
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400 font-mono text-xs">
                        <th className="py-2 pr-3">Đợt thi</th>
                        <th className="py-2 px-3">Thời gian đăng ký</th>
                        <th className="py-2 px-3">Ngày thi</th>
                        <th className="py-2 px-3">Công bố điểm</th>
                        <th className="py-2 pl-3">Địa điểm / Cụm thi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70">
                      {exam.rounds.map((r, i) => (
                        <tr key={i}>
                          <td className="py-2.5 pr-3 font-bold text-cyan-300 whitespace-nowrap">{r.roundName}</td>
                          <td className="py-2.5 px-3 text-slate-200 whitespace-nowrap">{r.registerWindow}</td>
                          <td className="py-2.5 px-3 font-bold text-emerald-300 whitespace-nowrap">{r.examDate}</td>
                          <td className="py-2.5 px-3 text-slate-300 whitespace-nowrap">{r.resultDate}</td>
                          <td className="py-2.5 pl-3 text-slate-300 text-xs leading-relaxed">{r.locations}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p className="text-xs text-amber-300/95 bg-amber-950/20 border border-amber-500/20 rounded-xl px-3 py-2">
                  <strong>💡 Lưu ý:</strong> {exam.keyTips}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION 3: DOSSIER CHECKLIST */}
      {activeSection === 'dossier' && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#121723] border border-slate-800 p-4">
            <div className="space-y-1 flex-1 min-w-[220px]">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-emerald-300 font-bold">
                  Đã đánh dấu chuẩn bị: {checkedIds.length} / {DOSSIER_CHECKLIST_2026.length} giấy tờ
                </span>
                <span className="text-white font-bold">{progressPct}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-emerald-400 transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
            {checkedIds.length > 0 && (
              <button
                type="button"
                onClick={() => setCheckedIds([])}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs text-slate-300 flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Đặt lại</span>
              </button>
            )}
          </div>

          {dossierGroups.map((grp) => (
            <div key={grp.key} className="rounded-2xl border border-slate-800 bg-[#121723] overflow-hidden">
              <div className="px-4 py-3 bg-[#182032] border-b border-slate-700 font-bold text-sm text-cyan-300">
                {grp.label}
              </div>
              <div className="divide-y divide-slate-800/70">
                {grp.items.map((item) => {
                  const isChecked = checkedIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleCheck(item.id)}
                      className="w-full text-left px-4 py-3.5 flex items-start gap-3 hover:bg-slate-800/30 transition-colors cursor-pointer"
                    >
                      <div className="mt-0.5 shrink-0">
                        {isChecked ? (
                          <CheckSquare className="w-5 h-5 text-emerald-400" />
                        ) : (
                          <Square className="w-5 h-5 text-slate-500" />
                        )}
                      </div>
                      <div className="space-y-1 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`text-sm font-bold ${isChecked ? 'line-through text-slate-400' : 'text-white'}`}>
                            {item.title}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-blue-950 text-blue-300 border border-blue-500/30 text-[10px] font-mono font-bold">
                            {item.requirementType}
                          </span>
                        </div>
                        <p className="text-xs text-slate-300">
                          <strong className="text-slate-400">Đối tượng:</strong> {item.whoNeedsIt} ·{' '}
                          <strong className="text-amber-300">Lưu ý:</strong> {item.note}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </section>
      )}
    </div>
  );
};
