import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle } from 'lucide-react';

interface Props {
  prediction: number;
  confidences: number[];
}

const PredictionResults = ({ prediction, confidences }: Props) => {
  if (prediction < 0 || confidences.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[300px] text-neutral-600">
        <HelpCircle className="w-12 h-12 mb-3 opacity-30" />
        <p className="text-sm font-medium text-neutral-500">Waiting for input…</p>
        <p className="text-xs text-neutral-600 mt-1">Draw a digit &amp; click Predict</p>
      </div>
    );
  }

  const sorted = confidences
    .map((c, i) => ({ conf: c, digit: i }))
    .sort((a, b) => b.conf - a.conf);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={prediction + '-' + confidences[prediction]}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -16 }}
        transition={{ duration: 0.35 }}
        className="flex flex-col items-center gap-5"
      >
        <div className="text-center">
          <p className="text-[10px] uppercase tracking-[0.2em] text-violet-400 font-bold mb-1">Recognized Digit</p>
          <motion.div
            initial={{ scale: 0.4, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 250, damping: 18 }}
            className="text-8xl font-black text-transparent bg-clip-text bg-gradient-to-br from-violet-300 via-cyan-300 to-emerald-300 leading-none"
          >
            {prediction}
          </motion.div>
          <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 bg-violet-500/10 border border-violet-500/20 rounded-full">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-violet-300 font-semibold">
              {(confidences[prediction] * 100).toFixed(1)}% confidence
            </span>
          </div>
        </div>

        <div className="w-full space-y-1">
          {sorted.map(({ digit, conf }, idx) => (
            <motion.div
              key={digit}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.04 }}
              className="flex items-center gap-2.5"
            >
              <span className={`text-xs font-mono w-3 text-right font-bold ${digit === prediction ? 'text-violet-300' : 'text-neutral-600'}`}>
                {digit}
              </span>
              <div className="flex-1 h-4 bg-neutral-800/60 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.max(conf * 100, 0.5)}%` }}
                  transition={{ duration: 0.5, delay: idx * 0.04 }}
                  className={`h-full rounded-full ${
                    digit === prediction
                      ? 'bg-gradient-to-r from-violet-500 to-cyan-400'
                      : 'bg-neutral-700/50'
                  }`}
                />
              </div>
              <span className={`text-[11px] font-mono w-11 text-right ${digit === prediction ? 'text-cyan-300 font-bold' : 'text-neutral-600'}`}>
                {(conf * 100).toFixed(1)}%
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PredictionResults;
