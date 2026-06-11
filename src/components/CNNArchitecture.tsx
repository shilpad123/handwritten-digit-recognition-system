import { Fragment } from 'react';
import { motion } from 'framer-motion';

const layers = [
  { name: 'Input', size: '28×28×1', color: 'from-neutral-500 to-neutral-600', w: 48, h: 76, desc: 'Grayscale Image' },
  { name: 'Conv2D', size: '26×26×32', color: 'from-violet-500 to-violet-600', w: 44, h: 70, desc: '32 filters, 3×3, ReLU' },
  { name: 'MaxPool', size: '13×13×32', color: 'from-cyan-500 to-cyan-600', w: 36, h: 56, desc: '2×2 pooling' },
  { name: 'Conv2D', size: '11×11×64', color: 'from-violet-500 to-violet-600', w: 42, h: 66, desc: '64 filters, 3×3, ReLU' },
  { name: 'MaxPool', size: '5×5×64', color: 'from-cyan-500 to-cyan-600', w: 30, h: 46, desc: '2×2 pooling' },
  { name: 'Flatten', size: '1600', color: 'from-amber-500 to-orange-500', w: 18, h: 82, desc: 'Reshape to 1D' },
  { name: 'Dense', size: '128', color: 'from-pink-500 to-rose-500', w: 18, h: 56, desc: 'ReLU + Dropout(0.25)' },
  { name: 'Output', size: '10', color: 'from-emerald-500 to-teal-500', w: 18, h: 36, desc: 'Softmax' },
];

const CNNArchitecture = () => {
  return (
    <div className="w-full overflow-x-auto">
      <div className="flex items-end justify-center gap-1.5 sm:gap-3 md:gap-4 py-4 min-w-[600px]">
        {layers.map((layer, i) => (
          <Fragment key={layer.name + i}>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="flex flex-col items-center gap-1.5 group cursor-default"
            >
              <div className="text-[9px] text-neutral-500 font-medium text-center leading-tight opacity-0 group-hover:opacity-100 transition-opacity duration-200 h-6 flex items-end">
                {layer.desc}
              </div>
              <div
                className={`bg-gradient-to-b ${layer.color} rounded-md shadow-lg border border-white/10 flex items-center justify-center transition-all group-hover:scale-110 group-hover:shadow-xl`}
                style={{ width: layer.w, height: layer.h }}
              >
                <div className="text-[7px] sm:text-[8px] text-white/80 font-mono text-center leading-tight px-0.5">
                  {layer.size}
                </div>
              </div>
              <div className="text-[9px] sm:text-[10px] text-neutral-400 font-bold text-center tracking-wide">
                {layer.name}
              </div>
            </motion.div>
            {i < layers.length - 1 && (
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 + 0.04 }}
                className="text-neutral-700 text-sm mb-8 shrink-0 select-none"
              >
                →
              </motion.div>
            )}
          </Fragment>
        ))}
      </div>
    </div>
  );
};

export default CNNArchitecture;
