import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Play,
  Pause,
  RotateCcw,
  Coffee,
  BookOpen,
  X,
  Volume2,
  CloudRain,
  Waves,
  Plus,
  Minus,
  Lock,
  Sparkles,
} from 'lucide-react';
import { Language, getTranslation } from '../../services/i18n';
import { AmbientSoundType, PomodoroVisualStyle } from '../../types/settings';
import { ThemePalette, THEME_PALETTES } from '../../services/themes';
import { tr, getDir } from '../../services/lang';
import { PomodoroVisual } from './PomodoroVisual';
import { FREE_TIMER_STYLES } from '../../services/proConfig';

interface StudyTimerPanelProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  phase: 'study' | 'break';
  secondsRemaining: number;
  isRunning: boolean;
  isStudyModeActive?: boolean;
  isStudyBarActive?: boolean;
  studyDurationMinutes: number;
  breakDurationMinutes: number;
  ambientSound?: AmbientSoundType;
  ambientVolume?: number;
  pomodoroVisualStyle?: PomodoroVisualStyle;
  isPro?: boolean;
  palette?: ThemePalette;
  onStartStudySession?: () => void;
  onToggleRun: () => void;
  onReset: () => void;
  onChangeAmbient?: (sound: AmbientSoundType, volume: number) => void;
  onChangeDurations?: (studyMinutes: number, breakMinutes: number) => void;
  onChangeVisualStyle?: (style: PomodoroVisualStyle) => void;
  onUpgradePro?: () => void;
}

export const StudyTimerPanel: React.FC<StudyTimerPanelProps> = ({
  isOpen,
  onClose,
  language,
  phase,
  secondsRemaining,
  isRunning,
  isStudyModeActive = false,
  isStudyBarActive = false,
  studyDurationMinutes,
  breakDurationMinutes,
  ambientSound = 'none',
  ambientVolume = 0.35,
  pomodoroVisualStyle = 'classic',
  isPro = false,
  palette = THEME_PALETTES.deepSea,
  onStartStudySession,
  onToggleRun,
  onReset,
  onChangeAmbient,
  onChangeDurations,
  onChangeVisualStyle,
  onUpgradePro,
}) => {
  const t = getTranslation(language);
  const isRTL = getDir() === 'rtl';

  if (!isOpen) return null;

  const adjustStudyMinutes = (nextMins: number) => {
    const clamped = Math.min(180, Math.max(5, nextMins));
    onChangeDurations?.(clamped, breakDurationMinutes);
  };

  const adjustBreakMinutes = (nextMins: number) => {
    const clamped = Math.min(60, Math.max(1, nextMins));
    onChangeDurations?.(studyDurationMinutes, clamped);
  };

  const displaySeconds = isStudyModeActive ? secondsRemaining : studyDurationMinutes * 60;
  const minutes = Math.floor(displaySeconds / 60);
  const seconds = displaySeconds % 60;
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  const totalSeconds = phase === 'study' ? studyDurationMinutes * 60 : breakDurationMinutes * 60;
  const progressPercent = isStudyModeActive
    ? Math.round(((totalSeconds - secondsRemaining) / Math.max(1, totalSeconds)) * 100)
    : 0;

  const effectiveStyle: PomodoroVisualStyle =
    isPro || FREE_TIMER_STYLES.includes(pomodoroVisualStyle) ? pomodoroVisualStyle : 'classic';

  const visualOptions: Array<{ id: PomodoroVisualStyle; label: string }> = [
    { id: 'classic', label: tr('ساده') },
    { id: 'liquid', label: tr('موج مایع') },
    { id: 'ring', label: tr('حلقه نوری') },
    { id: 'blocks', label: tr('بلوک تمرکز') },
    { id: 'plant', label: tr('رشد جوانه') },
  ];

  const ambientOptions: Array<{ id: AmbientSoundType; label: string }> = [
    { id: 'none', label: tr("بی‌صدا") },
    { id: 'rain', label: tr("باران") },
    { id: 'cafe', label: tr("ملایم") },
    { id: 'whitenoise', label: tr("نویز") },
  ];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 10 }}
        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
        dir={isRTL ? 'rtl' : 'ltr'}
        className={`fixed right-4 w-[336px] max-w-[calc(100vw-2rem)] z-50 select-none ${
          isStudyBarActive ? 'bottom-[248px]' : 'bottom-[216px]'
        }`}
      >
        <div
          className={`bg-white/95 dark:bg-[#0B1522]/96 backdrop-blur-xl rounded-3xl border ${palette.borderClass} text-[#0D1B2A] dark:text-[#E0E1DD] text-center flex flex-col overflow-hidden ${
            isStudyBarActive ? 'max-h-[344px]' : 'max-h-[370px]'
          }`}
          style={{ boxShadow: 'none' }}
        >
          <div
            className="shrink-0 flex items-center justify-between px-4 py-3 border-b border-slate-200/80 dark:border-[#2B405B]/60"
            style={{
              background:
                phase === 'study' || !isStudyModeActive
                  ? `linear-gradient(135deg, ${palette.primaryHex}18, transparent)`
                  : 'linear-gradient(135deg, rgba(176, 132, 72, 0.14), transparent)',
            }}
          >
            <div className="flex items-center gap-2 text-xs font-semibold">
              <div
                className="w-7 h-7 rounded-xl flex items-center justify-center border"
                style={{
                  color: phase === 'study' || !isStudyModeActive ? palette.primaryHex : '#B08448',
                  backgroundColor:
                    phase === 'study' || !isStudyModeActive
                      ? `${palette.primaryHex}18`
                      : 'rgba(176, 132, 72, 0.14)',
                  borderColor:
                    phase === 'study' || !isStudyModeActive
                      ? `${palette.primaryHex}35`
                      : 'rgba(176, 132, 72, 0.32)',
                }}
              >
                {phase === 'study' || !isStudyModeActive ? (
                  <BookOpen className="w-3.5 h-3.5" />
                ) : (
                  <Coffee className="w-3.5 h-3.5" />
                )}
              </div>
              <span>
                {phase === 'study' || !isStudyModeActive
                  ? tr("تنظیم تایمر مطالعه")
                  : tr("زمان استراحت")}
              </span>
            </div>
            <button
              onClick={onClose}
              className="text-[#778DA9] hover:text-[#0D1B2A] dark:hover:text-[#E0E1DD] hover:bg-slate-200/70 dark:hover:bg-[#1B263B] transition-colors p-1 rounded-xl cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto min-h-0 space-y-2.5 p-4">
            {/* Live Filling Pomodoro Display */}
            <PomodoroVisual
              styleType={effectiveStyle}
              progressPercent={progressPercent}
              phase={phase}
              formattedTime={formattedTime}
              isRunning={isRunning}
              palette={palette}
            />

            {/* Pomodoro Filling Visual Style Picker (Pro feature) */}
            {onChangeVisualStyle && (
              <div className="p-2.5 rounded-2xl bg-slate-50/90 dark:bg-[#132133]/85 border border-slate-200/80 dark:border-[#2B405B]/70 text-start space-y-1.5">
                <div className="flex items-center justify-between text-[11px] text-[#1B263B] dark:text-[#E0E1DD]">
                  <span className="flex items-center gap-1 font-medium">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>{tr('حالت پرشدن تایمر')}</span>
                  </span>
                  {!isPro && (
                    <span className="text-[9.5px] font-semibold px-1.5 py-0.5 rounded-md bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30">
                      {tr('پرو')}
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-3 gap-1 text-[10px]">
                  {visualOptions.map((opt) => {
                    const locked = !isPro && !FREE_TIMER_STYLES.includes(opt.id);
                    const selected = effectiveStyle === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          if (locked) {
                            onUpgradePro?.();
                            return;
                          }
                          onChangeVisualStyle(opt.id);
                        }}
                        className={`py-1 px-1.5 rounded-lg border transition-colors cursor-pointer flex items-center justify-center gap-1 ${
                          selected
                            ? 'text-white border-transparent font-medium shadow-sm'
                            : 'bg-white/90 dark:bg-[#0D1B2A]/85 text-[#1B263B] dark:text-[#E0E1DD] border-slate-200/80 dark:border-[#2B405B]/70'
                        }`}
                        style={selected ? { backgroundColor: palette.primaryHex } : undefined}
                      >
                        {locked && <Lock className="w-2.5 h-2.5 shrink-0 text-amber-500" />}
                        <span className="truncate">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Duration Customizer */}
            {(!isStudyModeActive || !isRunning) && onChangeDurations && (
              <div className="p-2.5 rounded-2xl bg-slate-50/90 dark:bg-[#132133]/85 border border-slate-200/80 dark:border-[#2B405B]/70 space-y-2 text-[11px]">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium text-[#1B263B] dark:text-[#E0E1DD]">
                    {tr("مدت مطالعه")}
                  </span>
                  <div className="flex items-center gap-1" dir="ltr">
                    <button
                      type="button"
                      onClick={() => adjustStudyMinutes(studyDurationMinutes - 5)}
                      className="w-6 h-6 rounded-lg bg-white/85 dark:bg-[#0D1B2A] border border-[#778DA9]/30 flex items-center justify-center hover:opacity-80 cursor-pointer"
                      title={tr("۵ دقیقه کمتر")}
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <input
                      type="number"
                      min="5"
                      max="180"
                      value={studyDurationMinutes}
                      onChange={(e) => adjustStudyMinutes(parseInt(e.target.value || '25', 10))}
                      className="w-12 h-6 rounded-lg bg-white/90 dark:bg-[#0D1B2A] border border-[#778DA9]/30 text-center font-mono tabular-nums text-[11px] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => adjustStudyMinutes(studyDurationMinutes + 5)}
                      className="w-6 h-6 rounded-lg bg-white/85 dark:bg-[#0D1B2A] border border-[#778DA9]/30 flex items-center justify-center hover:opacity-80 cursor-pointer"
                      title={tr("۵ دقیقه بیشتر")}
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-1 text-[10px]">
                  {[25, 45, 60, 90].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => adjustStudyMinutes(m)}
                      className={`py-1 rounded-lg border font-mono tabular-nums transition-colors cursor-pointer ${
                        studyDurationMinutes === m
                          ? 'text-white border-transparent font-medium'
                          : 'bg-white/80 dark:bg-[#0D1B2A]/80 border-[#778DA9]/25 dark:border-[#415A77]/40 text-[#1B263B] dark:text-[#E0E1DD]'
                      }`}
                      style={
                        studyDurationMinutes === m ? { backgroundColor: palette.primaryHex } : undefined
                      }
                    >
                      {tr('{n} د', { n: m })}
                    </button>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-[#778DA9]/20 dark:border-[#415A77]/30">
                  <span className="font-medium text-[#1B263B] dark:text-[#E0E1DD]">{tr("استراحت")}</span>
                  <div className="flex items-center gap-1" dir="ltr">
                    <button
                      type="button"
                      onClick={() => adjustBreakMinutes(breakDurationMinutes - 1)}
                      className="w-6 h-6 rounded-lg bg-white/85 dark:bg-[#0D1B2A] border border-[#778DA9]/30 flex items-center justify-center cursor-pointer"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-10 text-center font-mono tabular-nums font-medium">
                      {breakDurationMinutes}m
                    </span>
                    <button
                      type="button"
                      onClick={() => adjustBreakMinutes(breakDurationMinutes + 1)}
                      className="w-6 h-6 rounded-lg bg-white/85 dark:bg-[#0D1B2A] border border-[#778DA9]/30 flex items-center justify-center cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Ambient Sound */}
            {onChangeAmbient && (
              <div className="p-2.5 rounded-2xl bg-slate-50/90 dark:bg-[#132133]/85 border border-slate-200/80 dark:border-[#2B405B]/70 text-right space-y-2">
                <div className="flex items-center justify-between text-[11px] text-[#1B263B] dark:text-[#E0E1DD]">
                  <span className="flex items-center gap-1 font-medium">
                    {ambientSound === 'rain' ? (
                      <CloudRain className="w-3.5 h-3.5 text-teal-500" />
                    ) : (
                      <Waves className="w-3.5 h-3.5 text-teal-500" />
                    )}
                    <span>{tr("صدای محیطی")}</span>
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-1 text-[10px]">
                  {ambientOptions.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onChangeAmbient(opt.id, ambientVolume)}
                      className={`py-1 rounded-lg border transition-colors cursor-pointer ${
                        ambientSound === opt.id
                          ? 'text-white border-transparent font-medium'
                          : 'bg-white/80 dark:bg-[#0D1B2A]/80 text-[#1B263B] dark:text-[#E0E1DD] border-[#778DA9]/25 dark:border-[#415A77]/40'
                      }`}
                      style={
                        ambientSound === opt.id ? { backgroundColor: '#3D7A74' } : undefined
                      }
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                {ambientSound !== 'none' && (
                  <div className="flex items-center gap-2 pt-0.5">
                    <Volume2 className="w-3 h-3 text-[#3D7A74] dark:text-[#6AA69F] shrink-0" />
                    <input
                      type="range"
                      min="0.05"
                      max="1"
                      step="0.05"
                      value={ambientVolume}
                      onChange={(e) => onChangeAmbient(ambientSound, parseFloat(e.target.value))}
                      className="flex-1 h-1 bg-[#778DA9]/30 rounded-lg cursor-pointer"
                      style={{ accentColor: '#3D7A74' }}
                    />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Controls */}
          <div className="shrink-0 flex items-center justify-center gap-2.5 px-4 py-3 border-t border-slate-200/80 dark:border-[#2B405B]/60">
            {isStudyModeActive ? (
              <>
                <button
                  onClick={onReset}
                  className="p-2 rounded-xl text-[#415A77] dark:text-[#778DA9] hover:bg-[#E0E1DD]/70 dark:hover:bg-[#1B263B] transition-colors cursor-pointer"
                  title={t.actions.reset}
                >
                  <RotateCcw className="w-4 h-4" />
                </button>

                <button
                  onClick={onToggleRun}
                  className="px-5 py-2 rounded-xl text-xs font-medium text-white shadow-sm flex items-center gap-1.5 transition-all cursor-pointer hover:opacity-90"
                  style={{
                    backgroundColor: isRunning ? '#B08448' : palette.primaryHex,
                  }}
                >
                  {isRunning ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      <span>{t.actions.pause}</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>{tr("ادامه مطالعه")}</span>
                    </>
                  )}
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => onStartStudySession?.()}
                className="w-full py-2 rounded-xl text-xs font-medium text-white shadow-sm flex items-center justify-center gap-1.5 transition-all cursor-pointer hover:opacity-90"
                style={{ backgroundColor: palette.primaryHex }}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>{tr('شروع مطالعه ({n} دقیقه)', { n: studyDurationMinutes })}</span>
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
