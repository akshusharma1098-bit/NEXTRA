'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play, RotateCcw, X, Sparkles } from 'lucide-react';
import { useApp, DEMO_STEPS } from '@/lib/context/AppContext';

export function JudgeDemoOverlay() {
  const {
    demoActive,
    demoStepIndex,
    startDemo,
    stopDemo,
    nextDemoStep,
    prevDemoStep,
    resetDemo,
    locale,
  } = useApp();

  const current = DEMO_STEPS[demoStepIndex];

  return (
    <>
      {/* Floating Start Demo Pill when inactive */}
      {!demoActive && (
        <div className="fixed bottom-20 lg:bottom-6 right-4 z-50 flex items-center gap-2">
          <button
            onClick={startDemo}
            aria-label="Start Guided Judge Demo"
            className="flex items-center gap-2 rounded-full bg-navy dark:bg-orange text-white dark:text-navy px-4 py-2.5 text-sm font-bold shadow-2xl border-2 border-orange hover:scale-105 transition-transform"
          >
            <Play className="h-4 w-4 fill-current text-orange dark:text-navy" />
            <span>{locale === 'hi' ? 'जज डेमो शुरू करें' : 'Start Demo'}</span>
          </button>
        </div>
      )}

      {/* Active Guided Tour Tooltip Card */}
      <AnimatePresence>
        {demoActive && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            role="dialog"
            aria-label="Judge Demo Guided Tour"
            className="fixed bottom-20 lg:bottom-6 right-4 left-4 sm:left-auto sm:w-[400px] z-50 rounded-2xl bg-navy text-cream p-5 shadow-2xl border-2 border-orange"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange">
                <Sparkles className="h-4 w-4" />
                <span>
                  Judge Demo • Step {demoStepIndex + 1}/{DEMO_STEPS.length}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={resetDemo}
                  title="Reset Demo"
                  aria-label="Reset Demo"
                  className="rounded-lg p-1.5 text-gray-300 hover:bg-white/10 hover:text-orange transition-colors"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  onClick={stopDemo}
                  title="Exit Demo (Esc)"
                  aria-label="Exit Demo"
                  className="rounded-lg p-1.5 text-gray-300 hover:bg-white/10 hover:text-white transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <h3 className="font-display text-lg font-bold mt-2 text-white">
              {locale === 'hi' ? current.titleHi : current.title}
            </h3>
            <p className="text-sm text-gray-200 mt-1.5 leading-relaxed">
              {locale === 'hi' ? current.descriptionHi : current.description}
            </p>

            {/* Step Dots */}
            <div className="flex items-center gap-1.5 mt-4">
              {DEMO_STEPS.map((s) => (
                <div
                  key={s.step}
                  className={`h-1.5 rounded-full transition-all ${
                    s.step === demoStepIndex ? 'w-6 bg-orange' : 'w-2 bg-white/25'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/10">
              <span className="text-[11px] text-gray-400">Keys: ← / → / Esc</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={prevDemoStep}
                  disabled={demoStepIndex === 0}
                  className="inline-flex items-center gap-1 rounded-xl bg-white/10 px-3 py-1.5 text-xs font-semibold hover:bg-white/20 disabled:opacity-40"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  Back
                </button>
                <button
                  onClick={nextDemoStep}
                  className="inline-flex items-center gap-1 rounded-xl bg-orange text-navy px-4 py-1.5 text-xs font-bold hover:bg-orange-light"
                >
                  {demoStepIndex === DEMO_STEPS.length - 1 ? 'Finish' : 'Next'}
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
