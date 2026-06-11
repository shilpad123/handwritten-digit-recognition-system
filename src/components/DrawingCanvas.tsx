import { useRef, useState, useEffect, useCallback } from 'react';
import { Pen, RotateCcw, Sparkles } from 'lucide-react';
import { recognizeDigit } from '../utils/digitRecognizer';

interface DrawingCanvasProps {
  onPredict: (prediction: number, confidences: number[]) => void;
}

const DrawingCanvas = ({ onPredict }: DrawingCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasDrawn, setHasDrawn] = useState(false);
  const strokeCountRef = useRef(0);

  const initCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }, []);

  useEffect(() => { initCanvas(); }, [initCanvas]);

  const setStroke = (ctx: CanvasRenderingContext2D) => {
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 18;
    ctx.strokeStyle = '#ffffff';
  };

  const getPos = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const sx = canvas.width / rect.width;
    const sy = canvas.height / rect.height;
    if ('touches' in e) {
      return { x: (e.touches[0].clientX - rect.left) * sx, y: (e.touches[0].clientY - rect.top) * sy };
    }
    return { x: (e.clientX - rect.left) * sx, y: (e.clientY - rect.top) * sy };
  };

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    setStroke(ctx);
    const pos = getPos(e);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
    // Draw a dot for single clicks
    ctx.lineTo(pos.x + 0.1, pos.y + 0.1);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
    setIsDrawing(true);
    setHasDrawn(true);
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    if (!isDrawing) return;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    setStroke(ctx);
    const pos = getPos(e);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  };

  const stopDrawing = useCallback(() => {
    if (!isDrawing) return;
    setIsDrawing(false);
    strokeCountRef.current++;

    // Auto-predict after each stroke
    const canvas = canvasRef.current;
    if (!canvas) return;
    const result = recognizeDigit(canvas);
    if (result.prediction >= 0) {
      onPredict(result.prediction, result.confidences);
    }
  }, [isDrawing, onPredict]);

  const clearCanvas = () => {
    initCanvas();
    setHasDrawn(false);
    strokeCountRef.current = 0;
    onPredict(-1, []);
  };

  const handlePredict = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const result = recognizeDigit(canvas);
    onPredict(result.prediction, result.confidences);
  }, [onPredict]);

  return (
    <div className="flex flex-col items-center gap-5 w-full">
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-violet-600/30 via-cyan-500/30 to-violet-600/30 rounded-2xl blur-sm opacity-60 group-hover:opacity-100 transition-opacity" />
        <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-neutral-950">
          <canvas
            ref={canvasRef}
            width={280}
            height={280}
            className="cursor-crosshair touch-none w-[260px] h-[260px] sm:w-[280px] sm:h-[280px]"
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
            onTouchStart={startDrawing}
            onTouchMove={draw}
            onTouchEnd={stopDrawing}
          />
          {!hasDrawn && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="text-center text-neutral-600">
                <Pen className="w-7 h-7 mx-auto mb-2 animate-bounce" />
                <p className="text-sm font-medium">Draw a digit</p>
                <p className="text-xs opacity-60">0 – 9</p>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="flex gap-3 w-full max-w-[280px]">
        <button
          onClick={clearCanvas}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded-xl transition-all text-sm font-medium border border-neutral-700/50 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Clear
        </button>
        <button
          onClick={handlePredict}
          disabled={!hasDrawn}
          className="flex-[1.6] flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white rounded-xl transition-all text-sm font-bold shadow-lg shadow-violet-500/20 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          Predict
        </button>
      </div>
      <p className="text-[10px] text-neutral-700 text-center">
        Auto-predicts after each stroke · Click Predict to re-analyze
      </p>
    </div>
  );
};

export default DrawingCanvas;
