import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX, ArrowRight, Compass, CheckCircle2 } from 'lucide-react';
import { sfx } from '../services/soundEffects';

interface NexoraGuideWelcomeProps {
  onExploreMajors?: () => void;
  onTakeTest?: () => void;
  onOpenAIChat?: (prompt?: string) => void;
}

export const NexoraGuideWelcome: React.FC<NexoraGuideWelcomeProps> = ({
  onExploreMajors,
  onTakeTest
}) => {
  // Always show greeting prologue when entering/refreshing website as requested
  const [hasEntered, setHasEntered] = useState(false);

  const [step, setStep] = useState<1 | 2>(1); // Step 1: Xin chào, Step 2: Bạn đã xác định ngành nghề chưa?
  const [isMuted, setIsMuted] = useState(false);
  const [typedText, setTypedText] = useState('');

  const fullTextStep1 = "Xin chào bạn! Mình là hướng dẫn viên của Nexora. Rất vui được đồng hành cùng bạn trên con đường chọn ngành và chọn trường đại học.";
  const fullTextStep2 = "Bạn đã xác định được ngành nghề phù hợp với mình chưa nè?";

  // Voice synthesis
  const speakText = (text: string) => {
    if (isMuted || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'vi-VN';
      utterance.rate = 1.0;
      utterance.pitch = 1.25;

      const voices = window.speechSynthesis.getVoices();
      const viVoice = voices.find(v => v.lang.includes('vi') || v.lang.includes('VN'));
      if (viVoice) utterance.voice = viVoice;

      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn('Voice synthesis error:', e);
    }
  };

  // Typewriter effect like Visual Novel
  useEffect(() => {
    if (hasEntered) return;
    const targetText = step === 1 ? fullTextStep1 : fullTextStep2;
    setTypedText('');
    let idx = 0;

    const interval = setInterval(() => {
      idx++;
      setTypedText(targetText.slice(0, idx));
      if (idx >= targetText.length) {
        clearInterval(interval);
      }
    }, 25);

    const voiceTimer = setTimeout(() => {
      if (step === 1) {
        speakText('Xin chào bạn! Mình là hướng dẫn viên của Nexora.');
      } else {
        speakText('Bạn đã xác định được ngành nghề phù hợp với mình chưa nè?');
      }
    }, 350);

    return () => {
      clearInterval(interval);
      clearTimeout(voiceTimer);
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [step, hasEntered, isMuted]);

  const handleFinishIntro = (action?: 'test' | 'explore') => {
    try {
      sessionStorage.setItem('nexora_visual_novel_entered', 'true');
      sfx.playUiClick();
    } catch {}
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setHasEntered(true);

    // Dispatch global event to sync Scientific4TabPortal
    if (action) {
      window.dispatchEvent(new CustomEvent('nexora_guide_select', { detail: { action } }));
    }

    if (action === 'test' && onTakeTest) {
      onTakeTest();
    } else if (action === 'explore' && onExploreMajors) {
      onExploreMajors();
    }
  };

  // If already entered, render small discrete floating button
  if (hasEntered) {
    return (
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        onClick={() => {
          setHasEntered(false);
          setStep(2);
        }}
        className="fixed bottom-5 right-5 z-50 p-1.5 pr-3 rounded-full bg-[#0D121D]/90 border border-cyan-500/30 shadow-lg shadow-cyan-950/40 hover:border-cyan-400 hover:scale-105 transition-all flex items-center gap-2 text-[11px] font-mono text-cyan-300 backdrop-blur-md cursor-pointer group"
        title="Gặp lại Hướng dẫn viên"
      >
        <img
          src="/texture/guide_greeting_waving.png"
          alt="Guide"
          className="w-6 h-6 object-contain"
        />
        <span className="font-semibold text-slate-300 group-hover:text-cyan-300 transition-colors">Hướng dẫn viên</span>
      </motion.button>
    );
  }

  // Visual Novel Fullscreen Screen Mode (Like 'The Nonexistence of You and Me')
  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex flex-col justify-between items-center bg-[#05070B] overflow-hidden select-none">
        {/* Subtle background ambient glow */}
        <div className="absolute inset-0 bg-radial from-cyan-950/25 via-[#05070B]/90 to-[#05070B] pointer-events-none" />

        {/* Top Control Bar: Discrete & Clean */}
        <header className="relative z-10 w-full max-w-4xl px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400">
            <span className="inline-block w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="tracking-wider uppercase font-semibold text-cyan-300">Nexora Prologue</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setIsMuted(!isMuted);
                if (!isMuted && typeof window !== 'undefined' && 'speechSynthesis' in window) {
                  window.speechSynthesis.cancel();
                }
              }}
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-cyan-300 border border-white/10 transition-colors cursor-pointer"
              title={isMuted ? 'Bật giọng nói' : 'Tắt giọng nói'}
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-cyan-400" />}
            </button>

            <button
              type="button"
              onClick={() => handleFinishIntro()}
              className="px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/10 text-xs font-mono transition-colors cursor-pointer"
            >
              Bỏ qua &rarr;
            </button>
          </div>
        </header>

        {/* Center: Cutout Transparent Character Sprite */}
        <main className="relative z-10 flex-1 flex items-end justify-center w-full max-w-3xl pb-2">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 35, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', damping: 20, stiffness: 200 }}
            className="relative flex items-end justify-center drop-shadow-[0_15px_30px_rgba(0,240,255,0.18)]"
          >
            <img
              src={step === 1 ? "/texture/guide_greeting_waving.png" : "/texture/guide_curious_ask.png"}
              alt="Nexora Guide"
              className="max-h-[52vh] sm:max-h-[60vh] object-contain pointer-events-none transition-all duration-300 filter drop-shadow-[0_0_20px_rgba(56,189,248,0.2)]"
            />
          </motion.div>
        </main>

        {/* Bottom: Visual Novel Dialogue & Choice Box */}
        <footer className="relative z-20 w-full max-w-3xl px-4 sm:px-6 pb-6">
          <div className="relative rounded-2xl bg-[#090D15]/95 border border-cyan-500/40 shadow-2xl shadow-black/90 p-5 sm:p-6 backdrop-blur-2xl">
            {/* Character Name Tag */}
            <div className="absolute -top-3 left-6 px-3 py-0.5 rounded-md bg-cyan-500 text-slate-950 font-mono text-[11px] font-black uppercase tracking-wider shadow-md shadow-cyan-500/30">
              Hướng Dẫn Viên
            </div>

            {/* Dialogue Text with Typing Cursor */}
            <div className="min-h-[56px] text-sm sm:text-base text-slate-100 font-sans leading-relaxed tracking-wide pt-1">
              <span>{typedText}</span>
              <span className="inline-block w-1.5 h-4 ml-1 bg-cyan-400 animate-pulse align-middle" />
            </div>

            {/* Interaction Options */}
            <div className="pt-4 border-t border-slate-800/80 mt-3 flex flex-col sm:flex-row items-center justify-end gap-2.5">
              {step === 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    sfx.playUiClick();
                    setStep(2);
                  }}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs sm:text-sm font-mono transition-all shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2 cursor-pointer group"
                >
                  <span>Tiếp tục</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              ) : (
                <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleFinishIntro('test')}
                    className="w-full px-4 py-3 rounded-xl bg-cyan-950/40 hover:bg-cyan-900/50 border border-cyan-500/40 text-left transition-all flex items-center justify-between cursor-pointer group hover:border-cyan-400"
                  >
                    <div className="flex items-center gap-2.5">
                      <Compass className="w-4 h-4 text-cyan-400 group-hover:rotate-45 transition-transform" />
                      <div>
                        <div className="text-xs font-bold text-white group-hover:text-cyan-300">
                          Chưa, mình đang phân vân
                        </div>
                        <div className="text-[10px] text-slate-400 font-mono">
                          Làm bài trắc nghiệm Holland RIASEC
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-cyan-400 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleFinishIntro('explore')}
                    className="w-full px-4 py-3 rounded-xl bg-emerald-950/40 hover:bg-emerald-900/50 border border-emerald-500/40 text-left transition-all flex items-center justify-between cursor-pointer group hover:border-emerald-400"
                  >
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <div>
                        <div className="text-xs font-bold text-white group-hover:text-emerald-300">
                          Đã có định hướng rồi
                        </div>
                        <div className="text-[10px] text-slate-400 font-mono">
                          Vào tra cứu tổ hợp & điểm chuẩn
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-emerald-400 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </footer>
      </div>
    </AnimatePresence>
  );
};
