import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, MessageCircle, Volume2, VolumeX, X, ArrowRight, Compass, HelpCircle, CheckCircle2 } from 'lucide-react';
import { sfx } from '../services/soundEffects';

interface NexoraGuideWelcomeProps {
  onExploreMajors?: () => void;
  onTakeTest?: () => void;
  onOpenAIChat?: (prompt?: string) => void;
}

export const NexoraGuideWelcome: React.FC<NexoraGuideWelcomeProps> = ({
  onExploreMajors,
  onTakeTest,
  onOpenAIChat
}) => {
  // Check if user has already dismissed or interacted
  const [isVisible, setIsVisible] = useState(() => {
    try {
      const dismissed = sessionStorage.getItem('nexora_guide_dismissed');
      return dismissed !== 'true';
    } catch {
      return true;
    }
  });

  const [step, setStep] = useState<1 | 2>(1); // Step 1: Greeting ("Xin chào"), Step 2: "Bạn đã xác định ngành nghề chưa?"
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Play voice synthesis greeting in Vietnamese
  const speakText = (text: string) => {
    if (isMuted || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'vi-VN';
      utterance.rate = 1.0;
      utterance.pitch = 1.25; // cute friendly tone

      // Try finding Vietnamese voice
      const voices = window.speechSynthesis.getVoices();
      const viVoice = voices.find(v => v.lang.includes('vi') || v.lang.includes('VN'));
      if (viVoice) utterance.voice = viVoice;

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn('Voice synthesis error:', e);
    }
  };

  useEffect(() => {
    if (!isVisible) return;
    // Auto voice on step change after short mount delay
    const timer = setTimeout(() => {
      if (step === 1) {
        speakText('Xin chào bạn! Mình là hướng dẫn viên của Nexora.');
      } else {
        speakText('Bạn đã xác định được ngành nghề phù hợp với mình chưa nè?');
      }
    }, 600);

    return () => {
      clearTimeout(timer);
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [step, isVisible, isMuted]);

  const handleDismiss = () => {
    try {
      sessionStorage.setItem('nexora_guide_dismissed', 'true');
    } catch {}
    setIsVisible(false);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const handleNextToQuestion = () => {
    try { sfx.playUiClick(); } catch {}
    setStep(2);
  };

  if (!isVisible) {
    // Floating mini button to summon guide back
    return (
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        onClick={() => {
          setIsVisible(true);
          setStep(2);
        }}
        className="fixed bottom-6 right-6 z-50 p-2 rounded-full bg-[#121824]/90 border border-cyan-500/40 shadow-xl shadow-cyan-950/50 hover:border-cyan-400 hover:scale-105 transition-all flex items-center gap-2 text-xs font-mono text-cyan-300 backdrop-blur-md cursor-pointer group"
        title="Gặp hướng dẫn viên Nexora"
      >
        <img
          src="/texture/guide_greeting_waving.png"
          alt="Nexora Guide"
          className="w-8 h-8 rounded-full object-cover border border-cyan-400/50"
        />
        <span className="hidden sm:inline font-semibold pr-2">Hướng dẫn viên</span>
      </motion.button>
    );
  }

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 pointer-events-none flex items-end sm:items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="pointer-events-auto relative w-full max-w-lg rounded-2xl bg-[#0B0F17]/95 border border-cyan-500/40 shadow-2xl shadow-cyan-950/80 p-5 sm:p-6 backdrop-blur-xl overflow-hidden"
        >
          {/* Top subtle glow bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-emerald-400" />

          {/* Close & Mute Controls */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-cyan-400" />
                <span>NEXORA GUIDE</span>
              </span>
              {isSpeaking && (
                <span className="text-[10px] text-emerald-400 font-mono animate-pulse flex items-center gap-1">
                  <Volume2 className="w-3 h-3" />
                  <span>Đang nói...</span>
                </span>
              )}
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  setIsMuted(!isMuted);
                  if (!isMuted && typeof window !== 'undefined' && 'speechSynthesis' in window) {
                    window.speechSynthesis.cancel();
                  }
                }}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                title={isMuted ? 'Bật giọng nói' : 'Tắt giọng nói'}
              >
                {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-cyan-400" />}
              </button>
              <button
                type="button"
                onClick={handleDismiss}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                title="Đóng bảng hướng dẫn"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Content Layout */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
            {/* Guide Avatar */}
            <div className="relative shrink-0">
              <motion.div
                key={step}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="relative"
              >
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-gradient-to-b from-cyan-950/40 to-blue-950/20 border-2 border-cyan-400/50 p-1 shadow-lg shadow-cyan-500/20 overflow-hidden flex items-center justify-center">
                  <img
                    src={step === 1 ? "/texture/guide_greeting_waving.png" : "/texture/guide_curious_ask.png"}
                    alt="Nexora Assistant"
                    className="w-full h-full object-cover object-top rounded-xl"
                  />
                </div>
                {/* Status pulse dot */}
                <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-[#0B0F17] animate-ping" />
                <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-[#0B0F17]" />
              </motion.div>
            </div>

            {/* Dialog Text & Actions */}
            <div className="flex-1 text-center sm:text-left space-y-3">
              {step === 1 ? (
                <>
                  <div className="space-y-1">
                    <h3 className="text-lg font-bold text-white flex items-center justify-center sm:justify-start gap-1.5">
                      <span>Xin chào bạn!</span>
                      <span className="text-xl">👋</span>
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      Chào mừng bạn đến với <strong className="text-cyan-400">NEXORA 2026</strong> — Cổng thông tin cố vấn hướng nghiệp và tuyển sinh đại học chuẩn kiểm toán quốc gia.
                    </p>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={handleNextToQuestion}
                      className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs sm:text-sm transition-all shadow-lg shadow-cyan-500/25 flex items-center justify-center gap-2 cursor-pointer group"
                    >
                      <span>Tiếp tục</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="space-y-1">
                    <h3 className="text-base sm:text-lg font-bold text-white flex items-center justify-center sm:justify-start gap-1.5">
                      <span>Bạn đã xác định được ngành nghề chưa?</span>
                      <HelpCircle className="w-4 h-4 text-cyan-400" />
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Đừng lo nếu bạn vẫn đang băn khoăn nhé, mình có thể hỗ trợ bạn theo 2 hướng dưới đây:
                    </p>
                  </div>

                  {/* Options */}
                  <div className="grid grid-cols-1 gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        handleDismiss();
                        if (onTakeTest) onTakeTest();
                      }}
                      className="w-full p-2.5 rounded-xl bg-cyan-950/30 hover:bg-cyan-900/40 border border-cyan-500/30 text-left transition-colors flex items-center justify-between cursor-pointer group"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-lg bg-cyan-500/20 text-cyan-300 flex items-center justify-center shrink-0">
                          <Compass className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors">
                            Chưa, mình đang phân vân
                          </div>
                          <div className="text-[11px] text-slate-400">
                            Làm bài test Holland RIASEC để tìm ngành phù hợp
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-cyan-400 group-hover:translate-x-1 transition-transform" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        handleDismiss();
                        if (onExploreMajors) onExploreMajors();
                      }}
                      className="w-full p-2.5 rounded-xl bg-emerald-950/30 hover:bg-emerald-900/40 border border-emerald-500/30 text-left transition-colors flex items-center justify-between cursor-pointer group"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0">
                          <CheckCircle2 className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-white group-hover:text-emerald-300 transition-colors">
                            Đã có định hướng rồi
                          </div>
                          <div className="text-[11px] text-slate-400">
                            Tra cứu tổ hợp, điểm chuẩn và triển vọng ngành
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-emerald-400 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
