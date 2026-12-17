'use client';

import { useEffect, useRef } from 'react';

import { Button } from '@/components/admin/ui';

type Point = { x: number; y: number };

export const signatureScriptStyle = {
  fontFamily: '"Segoe Script", "Brush Script MT", "Apple Chancery", "Snell Roundhand", cursive',
} as const;

/** Drawn signature used by the portal agreement and the private signing page. */
export function SignaturePad({
  label,
  clearLabel,
  onChange,
}: {
  label: string;
  clearLabel: string;
  onChange: (png: string | null) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const strokes = useRef<Point[][]>([]);
  const current = useRef<Point[]>([]);
  const drawing = useRef(false);

  function paint() {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.lineWidth = 2.25;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#241c16';
    const all = current.current.length ? [...strokes.current, current.current] : strokes.current;
    for (const stroke of all) {
      if (!stroke.length) continue;
      ctx.beginPath();
      ctx.moveTo(stroke[0].x, stroke[0].y);
      if (stroke.length === 1) ctx.lineTo(stroke[0].x + 0.1, stroke[0].y + 0.1);
      for (const point of stroke.slice(1)) ctx.lineTo(point.x, point.y);
      ctx.stroke();
    }
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const fit = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.floor(canvas.clientWidth * ratio));
      const height = Math.max(1, Math.floor(canvas.clientHeight * ratio));
      if (canvas.width === width && canvas.height === height) return;
      canvas.width = width;
      canvas.height = height;
      paint();
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  function point(event: React.PointerEvent<HTMLCanvasElement>): Point {
    const rect = event.currentTarget.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }

  function publish() {
    const canvas = canvasRef.current;
    onChange(strokes.current.length && canvas ? canvas.toDataURL('image/png') : null);
  }

  return (
    <div className="grid gap-2">
      <p className="text-sm text-muted-foreground">{label}</p>
      <canvas
        ref={canvasRef}
        aria-label={label}
        className="h-36 w-full touch-none rounded-[10px] border border-input bg-white"
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          drawing.current = true;
          current.current = [point(event)];
          paint();
        }}
        onPointerMove={(event) => {
          if (!drawing.current) return;
          current.current = [...current.current, point(event)];
          paint();
        }}
        onPointerUp={(event) => {
          if (!drawing.current) return;
          drawing.current = false;
          const stroke = [...current.current, point(event)];
          current.current = [];
          if (stroke.length) strokes.current = [...strokes.current, stroke];
          paint();
          publish();
        }}
        onPointerCancel={() => {
          drawing.current = false;
          current.current = [];
          paint();
        }}
      />
      <Button
        type="button"
        variant="secondary"
        size="sm"
        className="w-full sm:w-auto"
        onClick={() => {
          strokes.current = [];
          current.current = [];
          drawing.current = false;
          paint();
          onChange(null);
        }}
      >
        {clearLabel}
      </Button>
    </div>
  );
}
