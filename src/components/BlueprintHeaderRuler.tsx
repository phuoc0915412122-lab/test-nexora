import React, { useEffect, useState, useRef } from 'react';
import { sfx } from '../services/soundEffects';
import { useTheme } from '../context/ThemeContext';
import { Bookmark, RefreshCw, Volume2, VolumeX, Menu } from 'lucide-react';
import { SYSTEM_UPDATE_COUNT, SYSTEM_LAST_UPDATED } from '../config/systemVersion';
import { VERIFIED_COMBINATIONS_219 } from '../data/verifiedAdmissionDatabase';

interface BlueprintHeaderRulerProps {
  currentTab: string;
  totalSections?: number;
  currentSectionIndex?: number;
  isGridActive?: boolean;
  onToggleGrid?: () => void;
  onOpenAIChat: () => void;
  onTriggerIntro?: () => void;
  viewportSize?: { width: number; height: number };
  onNavigate?: (tab: any) => void;
  savedCount?: number;
  onOpenTestRunner?: () => void;
  isSidebarOpen?: boolean;
  onToggleSidebar?: () => void;
}

/**
 * Technical Blueprint Header Ruler (Clean Top Bar with Gmail-style Menu Toggle)
 */
export const BlueprintHeaderRuler: React.FC<BlueprintHeaderRulerProps> = ({
  onOpenAIChat,
  onNavigate,
  savedCount,
  isSidebarOpen,
  onToggleSidebar
}) => {
  const { theme, toggleTheme, zoomLevel, zoomIn, zoomOut, setZoom } = useTheme();
  const isDarkMode = theme === 'dark';
  const progressFillRef = useRef<HTMLDivElement>(null);
  const [scrollPercent, setScrollPercent] = useState(0);
  const [isAudioMuted, setIsAudioMuted] = useState(false);

  useEffect(() => {
    let ticking = false;

    const updateScrollDOM = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const progress = Math.min(100, Math.max(0, (window.scrollY / totalScroll) * 100));
        if (progressFillRef.current) {
          progressFillRef.current.style.width = `${progress}%`;
        }
        setScrollPercent(Math.round(progress));
      } else {
        setScrollPercent(0);
      }
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(updateScrollDOM);
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    updateScrollDOM();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const handleToggleAudio = () => {
    const nextState = !isAudioMuted;
    setIsAudioMuted(nextState);
    sfx.setMuted(nextState);
    if (!nextState) {
      sfx.playUiSelect();
    }
  };

  return (
    <header className="w-full max-w-full overflow-x-clip bg-[#07080B]/95 border-b border-[#262630]/80 backdrop-blur-md sticky top-0 z-50 text-[11px] font-mono select-none">
      {/* Precision Scroll Tick Ruler Bar (clean, zero overlapping badge) */}
      <div className="relative w-full h-1 sm:h-1.5 border-b border-[#1c1d22]/80 overflow-hidden hidden sm:flex items-end bg-[#07080B]">
        <div
          ref={progressFillRef}
          className="absolute top-0 left-0 bottom-0 bg-[#3B82F6]/60 border-r border-[#60A5FA] pointer-events-none transition-[width] duration-75"
          style={{ width: '0%' }}
        />
        <div className="w-full flex justify-between px-2 items-end h-full opacity-30">
          {Array.from({ length: 48 }).map((_, i) => (
            <div
              key={i}
              className={`w-[1px] bg-[#EAEAE3] ${i % 6 === 0 ? 'h-1.5 opacity-90' : 'h-0.5 opacity-25'}`}
            />
          ))}
        </div>
      </div>

      {/* Real-time System Status & Update Counter Bar */}
      <div className="w-full bg-[#080B10] border-b border-[#1A1D27] px-2 sm:px-6 py-0.5 sm:py-1 text-[9.5px] sm:text-[10px] font-mono text-slate-400 flex items-center justify-between gap-1.5 overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-slate-300 hidden sm:inline">
            HỆ THỐNG: <strong className="text-emerald-400 font-bold">HOẠT ĐỘNG CHUẨN XÁC</strong>
          </span>
          <span className="text-slate-300 sm:hidden">
            <strong className="text-emerald-400 font-bold">NEXORA 2026</strong>
          </span>
          <span className="text-slate-600">|</span>
          <span className="px-1.5 py-0.2 rounded bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 font-bold flex items-center gap-1">
            <RefreshCw className="w-2.5 h-2.5 text-cyan-400" />
            <span>CẬP NHẬT #{SYSTEM_UPDATE_COUNT}</span>
          </span>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 shrink-0 text-slate-400 text-[9px] sm:text-[9.5px]">
          <span className="hidden md:inline">300 ĐẠI HỌC · {VERIFIED_COMBINATIONS_219.length} TỔ HỢP · KIỂM CHỨNG ĐỘC LẬP</span>
          <span className="hidden md:inline">·</span>
          <span className="hidden sm:inline">NGÀY {SYSTEM_LAST_UPDATED}</span>
          <span className="px-1.5 py-0.2 bg-[#141923] border border-[#262630] text-[#60A5FA] font-bold">
            {scrollPercent}%
          </span>
        </div>
      </div>

      {/* Consolidated Single Header Row */}
      <div className="w-full px-2 sm:px-5 h-11 sm:h-13 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: Gmail-style Menu Toggle + Brand Monogram & Role */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          {onToggleSidebar && (
            <button
              type="button"
              onClick={() => {
                sfx.playUiClick();
                onToggleSidebar();
              }}
              aria-label={isSidebarOpen ? 'Thu gọn thanh điều hướng' : 'Mở thanh điều hướng'}
              aria-expanded={isSidebarOpen}
              title={isSidebarOpen ? 'Thu gọn danh mục' : 'Mở rộng danh mục'}
              className="w-9 h-9 rounded-full hover:bg-[#1A1E2B] text-slate-200 hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              sfx.playUiHover();
              onNavigate?.('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-1 sm:gap-2 text-left group cursor-pointer"
          >
            <span className="font-bold text-white text-sm sm:text-lg tracking-tight font-sans group-hover:text-[#60A5FA] transition-colors">
              NX.
            </span>
            <div className="hidden sm:flex items-center gap-1.5 text-xs font-mono text-[#D1D5DB] tracking-wider uppercase">
              <span className="font-semibold text-white">NEXORA</span>
              <span className="text-slate-500">/</span>
              <span className="text-slate-300 hidden md:inline text-[11px] font-medium">WEBSITE HỖ TRỢ HƯỚNG NGHIỆP</span>
            </div>
          </button>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {savedCount !== undefined && savedCount > 0 && (
            <button
              type="button"
              onClick={() => onNavigate?.('so-sanh')}
              className="hidden md:flex items-center gap-1.5 text-[11px] font-mono text-[#EAEAE3] hover:text-[#60A5FA] transition-colors cursor-pointer mr-1"
            >
              <Bookmark className="w-3.5 h-3.5 text-[#3B82F6]" />
              <span>Đã lưu ({savedCount})</span>
            </button>
          )}

          {/* UI Zoom Pill (Desktop) */}
          <div
            className="hidden lg:flex items-center gap-1 px-1.5 py-0.5 rounded-full border border-[#262630] hover:border-[#3B82F6]/60 bg-[#121316] text-[#D1D5DB] text-[10px] font-mono transition-colors"
            title="Tùy chỉnh tỷ lệ phóng to giao diện"
          >
            <button
              type="button"
              onClick={() => {
                sfx.playUiClick();
                zoomOut();
              }}
              aria-label="Thu nhỏ giao diện (-5%)"
              title="Thu nhỏ giao diện (-5%)"
              className="w-4 h-4 rounded flex items-center justify-center hover:bg-[#262630] hover:text-white transition-colors cursor-pointer select-none text-[12px] leading-none"
            >
              −
            </button>
            <button
              type="button"
              onClick={() => {
                sfx.playUiClick();
                setZoom(1.0);
              }}
              aria-label="Đặt lại tỷ lệ hiển thị 100%"
              title="Bấm để đặt lại về 100% mặc định"
              className="px-1 font-semibold text-[#60A5FA] hover:underline cursor-pointer select-none text-[11px]"
            >
              {Math.round(zoomLevel * 100)}%
            </button>
            <button
              type="button"
              onClick={() => {
                sfx.playUiClick();
                zoomIn();
              }}
              aria-label="Phóng to giao diện (+5%)"
              title="Phóng to giao diện (+5%)"
              className="w-4 h-4 rounded flex items-center justify-center hover:bg-[#262630] hover:text-white transition-colors cursor-pointer select-none text-[12px] leading-none"
            >
              +
            </button>
          </div>

          {/* Theme Toggle Button */}
          <button
            type="button"
            onClick={() => {
              sfx.playUiClick();
              toggleTheme();
            }}
            aria-label={isDarkMode ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
            title={isDarkMode ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
            className="w-7 h-7 rounded-full border border-[#262630] hover:border-[#60A5FA] bg-[#121316] text-[#D1D5DB] hover:text-white flex items-center justify-center text-xs transition-colors cursor-pointer shrink-0"
          >
            {isDarkMode ? '◑' : '◐'}
          </button>

          {/* Accessible Audio Toggle Button (Clear Volume Icon + Label Tooltip) */}
          <button
            type="button"
            onClick={handleToggleAudio}
            aria-label={isAudioMuted ? 'Bật hiệu ứng âm thanh' : 'Tắt hiệu ứng âm thanh'}
            title={isAudioMuted ? 'Âm thanh đang tắt — bấm để bật hiệu ứng' : 'Âm thanh đang bật — bấm để tắt hiệu ứng'}
            className="hidden sm:flex items-center gap-1 px-2 h-7 rounded-full border border-[#262630] hover:border-[#60A5FA] bg-[#121316] text-slate-200 hover:text-white transition-colors cursor-pointer shrink-0 text-[10px]"
          >
            {isAudioMuted ? (
              <VolumeX className="w-3.5 h-3.5 text-rose-400" />
            ) : (
              <Volume2 className="w-3.5 h-3.5 text-[#60A5FA]" />
            )}
            <span className="hidden xl:inline">{isAudioMuted ? 'Tắt âm' : 'Âm thanh'}</span>
          </button>

          {/* Signature Pill Button */}
          <button
            type="button"
            onClick={() => {
              sfx.playActionSuccess();
              onOpenAIChat();
            }}
            className="px-2.5 sm:px-4 py-1.5 rounded-full bg-white text-[#07080B] hover:bg-[#E4E4E7] font-sans font-semibold text-xs tracking-tight transition-transform duration-200 hover:scale-[1.04] active:scale-[0.98] cursor-pointer flex items-center gap-1.5 shrink-0 whitespace-nowrap"
          >
            <span>Tham vấn ngay</span>
          </button>
        </div>
      </div>
    </header>
  );
};
