import { useEffect, useRef, useState } from "react";
import { Eraser, Sparkles } from "lucide-react";

/**
 * Neural Hub drawing canvas.
 * - User draws a digit/shape on a 2D canvas.
 * - We compute a 28x28 normalized grid (proxy for an MNIST-like input).
 * - A small SVG visualizes a 2-hidden-layer MLP whose neuron activations
 *   are derived deterministically from the drawing's pixel signature.
 * - No real ONNX runtime — this is a faithful visual proxy until weights ship.
 */

const LAYER_SIZES = [16, 14, 12, 10]; // input proxy, h1, h2, output (digits 0-9)

function hashPixels(grid: Float32Array): number[] {
  // Produce a stable 16-dim signature from the 28x28 grid.
  const sig = new Array(16).fill(0);
  const block = grid.length / sig.length;
  for (let i = 0; i < grid.length; i++) {
    sig[Math.floor(i / block)] += grid[i];
  }
  const max = Math.max(...sig, 1);
  return sig.map((v) => v / max);
}

function relu(x: number) {
  return x > 0 ? x : 0;
}

function softmax(arr: number[]) {
  const m = Math.max(...arr);
  const exps = arr.map((v) => Math.exp(v - m));
  const sum = exps.reduce((a, b) => a + b, 0) || 1;
  return exps.map((e) => e / sum);
}

// Deterministic pseudo-weight using sin hashing.
function weight(i: number, j: number, layer: number) {
  return Math.sin(i * 12.9898 + j * 78.233 + layer * 37.719) * 0.7;
}

function forward(sig: number[]): { activations: number[][]; prediction: number } {
  const a0 = sig;
  const a1 = new Array(LAYER_SIZES[1]).fill(0).map((_, j) => {
    let s = 0;
    for (let i = 0; i < LAYER_SIZES[0]; i++) s += a0[i] * weight(i, j, 0);
    return relu(s);
  });
  const a2 = new Array(LAYER_SIZES[2]).fill(0).map((_, j) => {
    let s = 0;
    for (let i = 0; i < LAYER_SIZES[1]; i++) s += a1[i] * weight(i, j, 1);
    return relu(s);
  });
  const logits = new Array(LAYER_SIZES[3]).fill(0).map((_, j) => {
    let s = 0;
    for (let i = 0; i < LAYER_SIZES[2]; i++) s += a2[i] * weight(i, j, 2);
    return s;
  });
  const out = softmax(logits);
  const prediction = out.indexOf(Math.max(...out));
  // Normalize each layer to 0..1 for visualization
  const norm = (arr: number[]) => {
    const max = Math.max(...arr.map(Math.abs), 1e-6);
    return arr.map((v) => Math.min(1, Math.abs(v) / max));
  };
  return {
    activations: [norm(a0), norm(a1), norm(a2), out],
    prediction,
  };
}

export const NeuralCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);
  const lastPos = useRef<{ x: number; y: number } | null>(null);
  const [activations, setActivations] = useState<number[][]>(() =>
    LAYER_SIZES.map((n) => new Array(n).fill(0)),
  );
  const [prediction, setPrediction] = useState<number | null>(null);
  const [confidence, setConfidence] = useState(0);
  const [hasInk, setHasInk] = useState(false);

  // Init canvas
  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = "#070713";
    ctx.fillRect(0, 0, c.width, c.height);
  }, []);

  const sample = () => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    const off = document.createElement("canvas");
    off.width = 28;
    off.height = 28;
    const octx = off.getContext("2d")!;
    octx.drawImage(c, 0, 0, 28, 28);
    const img = octx.getImageData(0, 0, 28, 28);
    const grid = new Float32Array(28 * 28);
    let total = 0;
    for (let i = 0; i < 28 * 28; i++) {
      // luminance from RGB; ink is bright on dark bg
      const r = img.data[i * 4];
      const g = img.data[i * 4 + 1];
      const b = img.data[i * 4 + 2];
      const v = (r * 0.299 + g * 0.587 + b * 0.114) / 255;
      grid[i] = v;
      total += v;
    }
    if (total < 5) {
      setActivations(LAYER_SIZES.map((n) => new Array(n).fill(0)));
      setPrediction(null);
      setConfidence(0);
      return;
    }
    const sig = hashPixels(grid);
    const { activations, prediction } = forward(sig);
    setActivations(activations);
    setPrediction(prediction);
    setConfidence(activations[3][prediction]);
  };

  const pos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const c = canvasRef.current!;
    const rect = c.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * c.width,
      y: ((e.clientY - rect.top) / rect.height) * c.height,
    };
  };

  const onDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    drawingRef.current = true;
    lastPos.current = pos(e);
    setHasInk(true);
    (e.target as HTMLCanvasElement).setPointerCapture(e.pointerId);
  };

  const onMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const c = canvasRef.current!;
    const ctx = c.getContext("2d")!;
    const p = pos(e);
    const lp = lastPos.current ?? p;
    const grad = ctx.createLinearGradient(lp.x, lp.y, p.x, p.y);
    grad.addColorStop(0, "#635BFF");
    grad.addColorStop(1, "#00E5E5");
    ctx.strokeStyle = grad;
    ctx.lineWidth = 14;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.shadowColor = "#00E5E5";
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.moveTo(lp.x, lp.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    lastPos.current = p;
    sample();
  };

  const onUp = () => {
    drawingRef.current = false;
    lastPos.current = null;
    sample();
  };

  const clear = () => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = "#070713";
    ctx.shadowBlur = 0;
    ctx.fillRect(0, 0, c.width, c.height);
    setActivations(LAYER_SIZES.map((n) => new Array(n).fill(0)));
    setPrediction(null);
    setConfidence(0);
    setHasInk(false);
  };

  // Layout for SVG visualization
  const W = 360;
  const H = 260;
  const layerX = LAYER_SIZES.map((_, l) => 30 + (l * (W - 60)) / (LAYER_SIZES.length - 1));
  const nodePos = LAYER_SIZES.map((n, l) => {
    const gap = (H - 30) / (n + 1);
    return Array.from({ length: n }, (_, i) => ({ x: layerX[l], y: 15 + (i + 1) * gap }));
  });

  return (
    <div className="grid md:grid-cols-[260px_1fr] gap-4">
      {/* Drawing pad */}
      <div className="glass rounded-2xl p-4 flex flex-col">
        <div className="flex items-center justify-between mb-3">
          <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
            input // 28×28
          </span>
          <button
            onClick={clear}
            className="font-mono text-[10px] uppercase tracking-widest flex items-center gap-1 text-muted-foreground hover:text-accent transition"
          >
            <Eraser className="w-3 h-3" /> clear
          </button>
        </div>
        <canvas
          ref={canvasRef}
          width={224}
          height={224}
          className="w-full aspect-square rounded-lg cursor-crosshair touch-none border border-border"
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerLeave={onUp}
        />
        <p className="font-mono text-[10px] text-muted-foreground mt-3 leading-relaxed">
          draw a digit, shape, or scribble. activations propagate through a
          4-layer MLP visualization in realtime.
        </p>
      </div>

      {/* Network viz */}
      <div className="glass rounded-2xl p-4 flex flex-col">
        <div className="flex items-center justify-between mb-2">
          <span className="font-mono text-[10px] uppercase tracking-widest text-accent flex items-center gap-2">
            <Sparkles className="w-3 h-3" /> forward pass
          </span>
          <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            {LAYER_SIZES.join(" → ")}
          </span>
        </div>

        <div className="flex-1 flex items-center justify-center">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto max-h-[280px]">
            {/* Connections */}
            {nodePos.slice(0, -1).map((layer, l) =>
              layer.map((a, i) =>
                nodePos[l + 1].map((b, j) => {
                  const act = (activations[l]?.[i] ?? 0) * (activations[l + 1]?.[j] ?? 0);
                  return (
                    <line
                      key={`${l}-${i}-${j}`}
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      stroke={act > 0.15 ? "hsl(180 100% 60%)" : "hsl(232 30% 25%)"}
                      strokeOpacity={Math.max(0.05, Math.min(1, act * 1.4))}
                      strokeWidth={act > 0.3 ? 1.1 : 0.5}
                    />
                  );
                }),
              ),
            )}
            {/* Nodes */}
            {nodePos.map((layer, l) =>
              layer.map((p, i) => {
                const a = activations[l]?.[i] ?? 0;
                const isOutput = l === LAYER_SIZES.length - 1;
                const isWinner = isOutput && i === prediction;
                return (
                  <g key={`n-${l}-${i}`}>
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r={isWinner ? 8 : 5}
                      fill={
                        a > 0.05
                          ? `hsl(${243 - a * 60} 100% ${55 + a * 15}%)`
                          : "hsl(232 30% 18%)"
                      }
                      stroke={isWinner ? "hsl(180 100% 60%)" : "transparent"}
                      strokeWidth={isWinner ? 1.5 : 0}
                      style={{
                        filter:
                          a > 0.4 ? "drop-shadow(0 0 6px hsl(243 100% 70%))" : undefined,
                        transition: "all 120ms",
                      }}
                    />
                    {isOutput && (
                      <text
                        x={p.x + 14}
                        y={p.y + 3}
                        fill={isWinner ? "hsl(180 100% 60%)" : "hsl(220 15% 65%)"}
                        fontSize="9"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {i}
                      </text>
                    )}
                  </g>
                );
              }),
            )}
          </svg>
        </div>

        <div className="mt-2 flex items-center justify-between font-mono text-xs">
          <span className="text-muted-foreground">
            {hasInk ? "inferring…" : "awaiting input"}
          </span>
          <span className="text-foreground">
            {prediction !== null ? (
              <>
                argmax = <span className="text-accent">{prediction}</span> ·{" "}
                <span className="text-muted-foreground">
                  conf {(confidence * 100).toFixed(0)}%
                </span>
              </>
            ) : (
              "—"
            )}
          </span>
        </div>
      </div>
    </div>
  );
};
