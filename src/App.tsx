import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  Brain,
  Cpu,
  Database,
  Layers,
  Mail,
  GraduationCap,
  Landmark,
  ChevronDown,
  ExternalLink,
  Sparkles,
  Zap,
  BarChart3,
  Code2,
  ArrowRight,
  Eye,
  Settings,
  Target,
  BookOpen,
  Workflow,
  Lightbulb,
  ScanLine,
  Ratio,
  Network,
  FlaskConical,
  Rocket,
  CheckCircle2,
} from 'lucide-react';
import DrawingCanvas from './components/DrawingCanvas';
import PredictionResults from './components/PredictionResults';
import CNNArchitecture from './components/CNNArchitecture';

/* ─── animation presets ─── */
const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};
const stagger = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay },
});

/* ─── section tag component ─── */
function SectionTag({ children, color = 'violet' }: { children: React.ReactNode; color?: string }) {
  const colors: Record<string, string> = {
    violet: 'bg-violet-500/10 border-violet-500/20 text-violet-400',
    cyan: 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400',
    amber: 'bg-amber-500/10 border-amber-500/20 text-amber-400',
    emerald: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400',
    rose: 'bg-rose-500/10 border-rose-500/20 text-rose-400',
    blue: 'bg-blue-500/10 border-blue-500/20 text-blue-400',
    orange: 'bg-orange-500/10 border-orange-500/20 text-orange-400',
  };
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.15em] border rounded-full ${colors[color] || colors.violet}`}>
      {children}
    </span>
  );
}

/* ========================================================================== */
export default function App() {
  const [prediction, setPrediction] = useState(-1);
  const [confidences, setConfidences] = useState<number[]>([]);

  const handlePredict = useCallback((pred: number, confs: number[]) => {
    setPrediction(pred);
    setConfidences(confs);
  }, []);

  return (
    <div className="min-h-screen bg-neutral-950 text-white selection:bg-violet-500/30">
      {/* ── ambient blobs ── */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute -top-40 left-1/4 w-[500px] h-[500px] bg-violet-600/[0.04] rounded-full blur-[120px]" />
        <div className="absolute top-1/3 -right-20 w-[400px] h-[400px] bg-cyan-500/[0.04] rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-1/2 w-[600px] h-[400px] bg-violet-500/[0.03] rounded-full blur-[140px]" />
      </div>

      {/* ================================================================== */}
      {/* NAV                                                                 */}
      {/* ================================================================== */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-neutral-950/70 backdrop-blur-2xl border-b border-white/[0.04]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
          <a href="#" className="flex items-center gap-2 group">
            <Brain className="w-5 h-5 text-violet-400 group-hover:rotate-12 transition-transform" />
            <span className="font-extrabold text-sm tracking-tight">
              <span className="text-violet-400">Digit</span><span className="text-neutral-300">AI</span>
            </span>
          </a>
          <div className="hidden md:flex items-center gap-7 text-xs text-neutral-500 font-medium">
            <a href="#how-it-works" className="hover:text-white transition-colors">How it Works</a>
            <a href="#overview" className="hover:text-white transition-colors">Overview</a>
            <a href="#architecture" className="hover:text-white transition-colors">Architecture</a>
            <a href="#demo" className="hover:text-white transition-colors">Demo</a>
            <a href="#use-cases" className="hover:text-white transition-colors">Use Cases</a>
            <a href="#technology" className="hover:text-white transition-colors">Technology</a>
          </div>
          <a href="#demo" className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold bg-violet-600 hover:bg-violet-500 rounded-lg transition-colors text-white">
            Try Demo <ArrowRight className="w-3 h-3" />
          </a>
        </div>
      </nav>

      {/* ================================================================== */}
      {/* 1 · HERO                                                            */}
      {/* ================================================================== */}
      <section className="relative min-h-screen flex items-center pt-14">
        <div className="absolute inset-0">
          <img src="/images/hero-digits.jpg" alt="" className="w-full h-full object-cover opacity-[0.12]" />
          <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/50 via-neutral-950/70 to-neutral-950" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 w-full py-20 md:py-0">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-violet-500/10 border border-violet-500/15 rounded-full text-xs font-semibold text-violet-400 mb-8">
              <Sparkles className="w-3.5 h-3.5" /> Deep Learning &middot; Convolutional Neural Networks
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[0.95] mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-300 via-cyan-300 to-emerald-300">
                Hand-Written
              </span>
              <br />
              <span className="text-white">Digit Recognition</span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              A deep learning system that <span className="text-white font-semibold">automatically recognizes handwritten digits</span> from
              images using <span className="text-violet-400 font-semibold">Convolutional Neural Networks (CNNs)</span>.
              Trained on the MNIST dataset with <span className="text-cyan-400 font-semibold">99.2 % accuracy</span>,
              it powers real-world applications from banking to postal services.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
              <a href="#demo" className="flex items-center gap-2 px-7 py-3 bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white rounded-xl text-sm font-bold shadow-lg shadow-violet-600/20 transition-all">
                <Zap className="w-4 h-4" />
                Try the Demo
              </a>
              <a href="#how-it-works" className="flex items-center gap-2 px-7 py-3 border border-white/10 hover:border-white/20 bg-white/[0.03] hover:bg-white/[0.06] text-neutral-300 rounded-xl text-sm font-semibold transition-all">
                Learn More <ChevronDown className="w-4 h-4" />
              </a>
            </div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="flex flex-wrap justify-center gap-3">
              {[
                { icon: BarChart3, label: 'Accuracy', val: '99.2 %' },
                { icon: Database, label: 'Train Set', val: '60,000' },
                { icon: Target, label: 'Classes', val: '0 – 9' },
                { icon: Cpu, label: 'Parameters', val: '~250 K' },
              ].map((s) => (
                <div key={s.label} className="flex items-center gap-2 px-3 py-1.5 bg-white/[0.04] border border-white/[0.06] rounded-lg text-xs">
                  <s.icon className="w-3.5 h-3.5 text-violet-400" />
                  <span className="text-neutral-500">{s.label}</span>
                  <span className="text-white font-bold">{s.val}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        <motion.a href="#how-it-works" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center text-neutral-600 hover:text-violet-400 transition-colors">
          <span className="text-[10px] mb-1.5 tracking-widest uppercase">Scroll</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </motion.a>
      </section>

      {/* ================================================================== */}
      {/* 2 · HOW IT WORKS                                                    */}
      {/* ================================================================== */}
      <section id="how-it-works" className="py-24 md:py-32 relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <motion.div {...fadeUp} className="text-center mb-16">
            <SectionTag color="cyan"><Lightbulb className="w-3 h-3" /> How It Works</SectionTag>
            <h2 className="text-3xl md:text-5xl font-black mt-4 mb-4">
              Inside the <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-violet-400">Neural Network</span>
            </h2>
            <p className="text-neutral-400 max-w-2xl mx-auto leading-relaxed">
              The system follows a multi-stage pipeline: an image of a handwritten digit is fed into a
              Convolutional Neural Network that extracts features at multiple scales, then classifies
              the digit through fully-connected layers with softmax output.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: ScanLine, title: '1. Image Input', desc: 'A 28×28 grayscale image of a handwritten digit is captured and normalized to pixel values between 0 and 1.', color: 'text-cyan-400', border: 'border-cyan-500/15 hover:border-cyan-500/30' },
              { icon: Layers, title: '2. Feature Extraction', desc: 'Convolutional layers apply learned filters to detect edges, curves, and patterns. Pooling layers reduce dimensionality while preserving key features.', color: 'text-violet-400', border: 'border-violet-500/15 hover:border-violet-500/30' },
              { icon: Target, title: '3. Classification', desc: 'Extracted features are flattened and passed through dense layers. Softmax activation outputs a probability distribution over digits 0–9.', color: 'text-emerald-400', border: 'border-emerald-500/15 hover:border-emerald-500/30' },
            ].map((item, i) => (
              <motion.div key={item.title} {...stagger(i * 0.12)} className={`bg-white/[0.02] border ${item.border} rounded-2xl p-7 transition-all duration-300`}>
                <item.icon className={`w-9 h-9 ${item.color} mb-4`} />
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-neutral-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 3 · OVERVIEW                                                        */}
      {/* ================================================================== */}
      <section id="overview" className="py-24 md:py-32 relative bg-white/[0.01]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div {...fadeUp} className="text-center mb-16">
            <SectionTag color="violet"><Eye className="w-3 h-3" /> Overview</SectionTag>
            <h2 className="text-3xl md:text-5xl font-black mt-4 mb-4">
              Project <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-pink-400">Overview</span>
            </h2>
            <p className="text-neutral-400 max-w-2xl mx-auto leading-relaxed">
              A comprehensive look at the goals, dataset, and key highlights of the handwritten digit recognition system.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <motion.div {...fadeUp}>
              <h3 className="text-xl font-bold mb-4 text-white">What is Digit Recognition?</h3>
              <p className="text-sm text-neutral-400 leading-relaxed mb-6">
                Handwritten digit recognition is the ability of a computer to interpret images of human-written
                numbers (0–9) and convert them into machine-readable format. This is one of the foundational
                problems in computer vision and machine learning.
              </p>
              <h3 className="text-xl font-bold mb-4 text-white">The MNIST Dataset</h3>
              <p className="text-sm text-neutral-400 leading-relaxed mb-6">
                The system is trained on the <span className="text-violet-400 font-semibold">MNIST dataset</span> — the benchmark
                for handwritten digit classification. It contains 70,000 labeled 28×28 grayscale images:
                60,000 for training and 10,000 for testing.
              </p>
              <div className="flex gap-2 flex-wrap">
                {Array.from({ length: 10 }, (_, d) => (
                  <div key={d} className="w-11 h-11 bg-neutral-800 border border-neutral-700/50 rounded-lg flex items-center justify-center">
                    <span className="text-lg font-bold text-white/70" style={{ fontFamily: 'cursive' }}>{d}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div {...fadeUp} className="grid grid-cols-2 gap-4">
              {[
                { label: 'Model Type', value: 'CNN', sub: 'Convolutional Neural Network', icon: Network, color: 'from-violet-500/20 to-violet-600/5' },
                { label: 'Accuracy', value: '99.2%', sub: 'On MNIST test set', icon: BarChart3, color: 'from-cyan-500/20 to-cyan-600/5' },
                { label: 'Training Data', value: '60K', sub: 'Labeled digit images', icon: Database, color: 'from-emerald-500/20 to-emerald-600/5' },
                { label: 'Output', value: '10 Classes', sub: 'Digits 0 through 9', icon: Ratio, color: 'from-amber-500/20 to-amber-600/5' },
              ].map((c, i) => (
                <motion.div key={c.label} {...stagger(i * 0.1)} className={`bg-gradient-to-br ${c.color} border border-white/[0.06] rounded-2xl p-5 text-center`}>
                  <c.icon className="w-6 h-6 mx-auto mb-2 text-white/40" />
                  <div className="text-2xl font-black text-white">{c.value}</div>
                  <div className="text-[11px] text-neutral-400 font-semibold mt-0.5">{c.label}</div>
                  <div className="text-[10px] text-neutral-600 mt-0.5">{c.sub}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 4 · PROCESS                                                         */}
      {/* ================================================================== */}
      <section id="process" className="py-24 md:py-32 relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <motion.div {...fadeUp} className="text-center mb-16">
            <SectionTag color="emerald"><Workflow className="w-3 h-3" /> Process</SectionTag>
            <h2 className="text-3xl md:text-5xl font-black mt-4 mb-4">
              ML <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Pipeline</span>
            </h2>
            <p className="text-neutral-400 max-w-xl mx-auto">End-to-end machine learning workflow from data collection to deployment.</p>
          </motion.div>

          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/40 via-cyan-500/30 to-transparent" />
            {[
              { step: '01', title: 'Data Collection', desc: 'Load MNIST dataset — 70,000 labeled grayscale images of handwritten digits (0-9).', icon: Database },
              { step: '02', title: 'Preprocessing', desc: 'Normalize pixel values to [0,1], reshape to 28×28×1 tensors, one-hot encode labels.', icon: Settings },
              { step: '03', title: 'Build Model', desc: 'Design CNN with Conv2D → MaxPooling → Dropout → Dense layers using Keras Sequential API.', icon: Layers },
              { step: '04', title: 'Training', desc: 'Train with Adam optimizer, categorical cross-entropy loss, batch size 128, for 10 epochs.', icon: FlaskConical },
              { step: '05', title: 'Evaluation', desc: 'Evaluate on test set — 99.2% accuracy. Analyze confusion matrix and classification report.', icon: CheckCircle2 },
              { step: '06', title: 'Deployment', desc: 'Export model and deploy as real-time web service for digit prediction on new images.', icon: Rocket },
            ].map((s, i) => (
              <motion.div key={s.step} {...stagger(i * 0.08)} className={`relative flex items-start mb-10 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                <div className="absolute left-5 md:left-1/2 -translate-x-1/2 w-10 h-10 bg-neutral-950 border-2 border-violet-500/30 rounded-full flex items-center justify-center z-10">
                  <s.icon className="w-4 h-4 text-violet-400" />
                </div>
                <div className={`ml-14 md:ml-0 md:w-[45%] ${i % 2 === 0 ? 'md:mr-auto md:pr-10' : 'md:ml-auto md:pl-10'}`}>
                  <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-5 hover:border-violet-500/20 transition-all">
                    <div className="text-[10px] font-bold text-violet-400/60 tracking-widest mb-1">STEP {s.step}</div>
                    <h3 className="font-bold text-white text-sm mb-1">{s.title}</h3>
                    <p className="text-xs text-neutral-500 leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 5 · ARCHITECTURE  — with 3D images                                  */}
      {/* ================================================================== */}
      <section id="architecture" className="py-24 md:py-32 relative bg-white/[0.01]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div {...fadeUp} className="text-center mb-16">
            <SectionTag color="rose"><Layers className="w-3 h-3" /> Architecture</SectionTag>
            <h2 className="text-3xl md:text-5xl font-black mt-4 mb-4">
              CNN <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-violet-400">Architecture</span>
            </h2>
            <p className="text-neutral-400 max-w-xl mx-auto">
              A sequential Convolutional Neural Network optimized for handwritten digit feature extraction.
            </p>
          </motion.div>

          {/* ── Hero 3D architecture image ── */}
          <motion.div {...fadeUp} className="mb-12 relative rounded-2xl overflow-hidden border border-white/[0.06] group">
            <img
              src="/images/3d-cnn-architecture.jpg"
              alt="3D CNN Architecture Visualization"
              className="w-full h-64 sm:h-80 md:h-96 object-cover group-hover:scale-[1.02] transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <h3 className="text-xl md:text-2xl font-black text-white mb-2">Convolutional Neural Network</h3>
              <p className="text-sm text-neutral-300 max-w-xl">
                Data flows from input image through convolutional filters, pooling layers, and fully connected layers — producing a probability distribution over 10 digit classes.
              </p>
            </div>
          </motion.div>

          {/* ── Layer diagram ── */}
          <motion.div {...fadeUp} className="bg-white/[0.02] border border-white/[0.06] rounded-2xl p-6 md:p-10 mb-10">
            <CNNArchitecture />
          </motion.div>

          {/* ── 3D layer cards ── */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {[
              {
                img: '/images/3d-conv-layer.jpg',
                title: 'Convolutional Layers',
                desc: 'Apply learnable 3×3 filters that slide over the input image to detect edges, curves, loops, and complex patterns. Each filter produces a feature map highlighting specific visual features. Two Conv2D layers (32 and 64 filters) progressively extract higher-level features.',
                color: 'text-violet-400',
                border: 'border-violet-500/20 hover:border-violet-500/40',
              },
              {
                img: '/images/3d-pooling-layer.jpg',
                title: 'Pooling & Dropout',
                desc: 'Max Pooling (2×2) reduces spatial dimensions by 75% while keeping the most activated features — making the model faster and more robust. Dropout randomly deactivates 25% of neurons during training to prevent overfitting.',
                color: 'text-cyan-400',
                border: 'border-cyan-500/20 hover:border-cyan-500/40',
              },
              {
                img: '/images/3d-dense-layer.jpg',
                title: 'Dense & Softmax Output',
                desc: 'Flattened features feed into a 128-neuron Dense layer with ReLU activation for non-linear combination. The final 10-neuron layer with Softmax outputs a probability distribution, selecting the digit with the highest confidence.',
                color: 'text-emerald-400',
                border: 'border-emerald-500/20 hover:border-emerald-500/40',
              },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                {...stagger(i * 0.12)}
                className={`bg-white/[0.02] border ${card.border} rounded-2xl overflow-hidden transition-all duration-300 group`}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={card.img}
                    alt={card.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-950/30 to-transparent" />
                  <h4 className={`absolute bottom-3 left-4 font-bold text-base ${card.color}`}>{card.title}</h4>
                </div>
                <div className="p-5">
                  <p className="text-xs text-neutral-400 leading-relaxed">{card.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* ── Code snippet ── */}
          <motion.div {...fadeUp} className="bg-neutral-900/80 border border-white/[0.06] rounded-2xl overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-2.5 bg-white/[0.03] border-b border-white/[0.04]">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
              <span className="text-[11px] text-neutral-600 ml-2 font-mono">model.py</span>
            </div>
            <pre className="p-5 text-xs sm:text-sm font-mono text-neutral-400 overflow-x-auto leading-relaxed">
              <code>{`import tensorflow as tf
from tensorflow import keras
from keras import layers

# Build CNN Model
model = keras.Sequential([
    layers.Conv2D(32, (3,3), activation='relu', input_shape=(28,28,1)),
    layers.MaxPooling2D((2,2)),
    layers.Conv2D(64, (3,3), activation='relu'),
    layers.MaxPooling2D((2,2)),
    layers.Flatten(),
    layers.Dropout(0.25),
    layers.Dense(128, activation='relu'),
    layers.Dense(10, activation='softmax')
])

model.compile(optimizer='adam',
              loss='categorical_crossentropy',
              metrics=['accuracy'])

# Train on MNIST
model.fit(X_train, y_train, epochs=10, batch_size=128,
          validation_data=(X_test, y_test))`}</code>
            </pre>
          </motion.div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 6 · DEMO                                                            */}
      {/* ================================================================== */}
      <section id="demo" className="py-24 md:py-32 relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <motion.div {...fadeUp} className="text-center mb-16">
            <SectionTag color="amber"><Zap className="w-3 h-3" /> Interactive Demo</SectionTag>
            <h2 className="text-3xl md:text-5xl font-black mt-4 mb-4">
              Try It <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-orange-400">Yourself</span>
            </h2>
            <p className="text-neutral-400 max-w-lg mx-auto">
              Draw any digit (0–9) on the canvas. The system <strong className="text-white">auto-predicts after each stroke</strong> by
              analyzing the actual pixels — matching your drawing against reference digit templates.
            </p>
          </motion.div>

          <motion.div {...fadeUp} className="grid md:grid-cols-2 gap-8 lg:gap-14 items-start max-w-4xl mx-auto">
            <div className="flex flex-col items-center">
              <p className="text-[10px] uppercase tracking-[0.2em] text-neutral-600 font-bold mb-4">Draw Input</p>
              <DrawingCanvas onPredict={handlePredict} />
            </div>
            <div className="flex flex-col items-center">
              <p className="text-[10px] uppercase tracking-[0.2em] text-neutral-600 font-bold mb-4">Model Output</p>
              <div className="w-full bg-white/[0.02] border border-white/[0.06] rounded-2xl p-6 min-h-[360px]">
                <PredictionResults prediction={prediction} confidences={confidences} />
              </div>
            </div>
          </motion.div>

          {/* tips */}
          <motion.div {...fadeUp} className="mt-10 max-w-2xl mx-auto">
            <div className="bg-amber-500/[0.06] border border-amber-500/15 rounded-xl p-5">
              <h4 className="text-sm font-bold text-amber-400 mb-2 flex items-center gap-2">
                <Lightbulb className="w-4 h-4" /> Tips for better results
              </h4>
              <ul className="text-xs text-neutral-400 space-y-1.5 leading-relaxed">
                <li>• Draw digits <strong className="text-white">large and centered</strong> on the canvas for best accuracy</li>
                <li>• Use <strong className="text-white">connected strokes</strong> — avoid lifting the pen too often in a single digit</li>
                <li>• Write <strong className="text-white">one digit at a time</strong> — click Clear between attempts</li>
                <li>• Draw in the <strong className="text-white">standard printed style</strong> (e.g. round 0, straight 1, curved 2)</li>
                <li>• Prediction updates <strong className="text-white">live after each stroke</strong> — keep adding strokes to refine</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 7 · USE CASES — with 3D images                                      */}
      {/* ================================================================== */}
      <section id="use-cases" className="py-24 md:py-32 relative bg-white/[0.01]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div {...fadeUp} className="text-center mb-16">
            <SectionTag color="blue"><BookOpen className="w-3 h-3" /> Use Cases</SectionTag>
            <h2 className="text-3xl md:text-5xl font-black mt-4 mb-4">
              Real-World <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Applications</span>
            </h2>
            <p className="text-neutral-400 max-w-xl mx-auto">
              Handwritten digit recognition powers mission-critical systems across industries.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                img: '/images/3d-bank-check.jpg',
                icon: Landmark,
                title: 'Bank Check Processing',
                desc: 'Automatically reading handwritten amounts on checks enables faster, error-free banking transactions. OCR systems process millions of checks daily, reducing human error and speeding up financial workflows.',
                iconColor: 'text-emerald-400',
                border: 'border-emerald-500/20 hover:border-emerald-500/40',
                tag: 'Finance',
                tagColor: 'bg-emerald-500/10 text-emerald-400',
              },
              {
                img: '/images/3d-education.jpg',
                icon: GraduationCap,
                title: 'Education',
                desc: 'Automated grading of handwritten math exams, digitization of student worksheets, and building interactive learning tools that give students instant feedback on their handwriting.',
                iconColor: 'text-blue-400',
                border: 'border-blue-500/20 hover:border-blue-500/40',
                tag: 'EdTech',
                tagColor: 'bg-blue-500/10 text-blue-400',
              },
              {
                img: '/images/3d-postal-sorting.jpg',
                icon: Mail,
                title: 'Postal Mail Sorting',
                desc: 'High-speed reading of ZIP codes on envelopes for automated postal sorting systems that route millions of letters per day, dramatically reducing delivery times and manual labor costs.',
                iconColor: 'text-violet-400',
                border: 'border-violet-500/20 hover:border-violet-500/40',
                tag: 'Logistics',
                tagColor: 'bg-violet-500/10 text-violet-400',
              },
            ].map((app, i) => (
              <motion.div
                key={app.title}
                {...stagger(i * 0.12)}
                className={`bg-white/[0.02] border ${app.border} rounded-2xl overflow-hidden transition-all duration-300 group`}
              >
                {/* 3D Image */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={app.img}
                    alt={app.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/30 to-transparent" />
                  {/* tag */}
                  <div className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold ${app.tagColor}`}>
                    {app.tag}
                  </div>
                  {/* icon */}
                  <div className="absolute bottom-3 left-4">
                    <app.icon className={`w-8 h-8 ${app.iconColor}`} />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-white mb-3">{app.title}</h3>
                  <p className="text-sm text-neutral-400 leading-relaxed">{app.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 8 · TECHNOLOGY                                                      */}
      {/* ================================================================== */}
      <section id="technology" className="py-24 md:py-32 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div {...fadeUp} className="text-center mb-16">
            <SectionTag color="orange"><Code2 className="w-3 h-3" /> Technology</SectionTag>
            <h2 className="text-3xl md:text-5xl font-black mt-4 mb-4">
              Tech <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-400">Stack</span>
            </h2>
            <p className="text-neutral-400 max-w-xl mx-auto">
              Industry-standard Python libraries powering every stage of the pipeline.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { name: 'TensorFlow', icon: Brain, color: 'text-orange-400', bg: 'bg-orange-500/10 border-orange-500/15 hover:border-orange-500/30', desc: 'Open-source deep learning framework for building, training, and deploying the CNN model at scale.' },
              { name: 'Keras', icon: Layers, color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/15 hover:border-red-500/30', desc: 'High-level neural network API for rapid model prototyping with clean, readable code.' },
              { name: 'NumPy', icon: Cpu, color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/15 hover:border-blue-500/30', desc: 'Numerical computing library for image preprocessing, array manipulation, and matrix operations.' },
              { name: 'Pandas', icon: Database, color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/15 hover:border-emerald-500/30', desc: 'Data analysis toolkit for handling training metadata, results logging, and evaluation metrics.' },
            ].map((tech, i) => (
              <motion.div key={tech.name} {...stagger(i * 0.1)} className={`${tech.bg} border rounded-2xl p-6 transition-all duration-300 group`}>
                <tech.icon className={`w-9 h-9 ${tech.color} mb-4 group-hover:scale-110 transition-transform`} />
                <h3 className={`text-base font-bold ${tech.color} mb-2`}>{tech.name}</h3>
                <p className="text-xs text-neutral-500 leading-relaxed">{tech.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div {...fadeUp} className="mt-10 flex flex-wrap justify-center gap-3">
            {['Python 3.x', 'CNNs', 'MNIST', 'Adam Optimizer', 'Softmax', 'ReLU', 'Dropout', 'Cross-Entropy', 'GPU Training', 'Batch Normalization'].map((t) => (
              <span key={t} className="px-3 py-1.5 bg-white/[0.03] border border-white/[0.06] rounded-full text-xs text-neutral-500 font-medium">
                {t}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* FOOTER                                                              */}
      {/* ================================================================== */}
      <footer className="py-10 border-t border-white/[0.04]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Brain className="w-4 h-4 text-violet-400" />
            <span className="text-sm font-bold"><span className="text-violet-400">Digit</span><span className="text-neutral-500">AI</span></span>
            <span className="text-[10px] text-neutral-700 ml-1">— CNN Deep Learning Project</span>
          </div>
          <div className="flex items-center gap-5">
            <a href="#" className="text-neutral-600 hover:text-violet-400 transition-colors"><ExternalLink className="w-4 h-4" /></a>
          </div>
          <p className="text-[10px] text-neutral-700">Built with TensorFlow · Keras · NumPy · Pandas</p>
        </div>
      </footer>
    </div>
  );
}
