import React, { useEffect, useRef } from "react";

const HeroInteractiveGrid = ({
  sectionRef,
  palette = "gold",
  cellSize = 48,
}) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef?.current;
    if (!canvas || !section) return undefined;

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const isViolet = palette === "violet";
    const fillRgb = isViolet ? "135, 91, 255" : "255, 190, 24";
    const borderRgb = isViolet ? "155, 122, 255" : "255, 203, 69";

    let width = 0;
    let height = 0;
    let rafId;
    let isRunning = false;

    // Map of "col,row" -> intensity (0..1)
    const activeCells = new Map();
    let lastCellKey = null;

    const resize = () => {
      const rect = section.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawFrame();
    };

    const drawGridLines = () => {
      ctx.strokeStyle = "rgba(255, 255, 255, 0.055)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= width; x += cellSize) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
      }
      for (let y = 0; y <= height; y += cellSize) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
      }
      ctx.stroke();
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      drawGridLines();

      for (const [key, intensity] of activeCells.entries()) {
        if (intensity <= 0.01) {
          activeCells.delete(key);
          continue;
        }
        const [col, row] = key.split(",").map(Number);
        const x = col * cellSize;
        const y = row * cellSize;

        // Soft inner fill
        ctx.fillStyle = `rgba(${fillRgb}, ${(intensity * 0.13).toFixed(3)})`;
        ctx.fillRect(x + 1, y + 1, cellSize - 2, cellSize - 2);

        // Crisp subtle border highlight
        ctx.strokeStyle = `rgba(${borderRgb}, ${(intensity * 0.36).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.strokeRect(x + 0.5, y + 0.5, cellSize - 1, cellSize - 1);

        // Smooth decay for trailing fade animation
        const next = intensity * 0.925;
        if (next <= 0.015) {
          activeCells.delete(key);
        } else {
          activeCells.set(key, next);
        }
      }

      if (activeCells.size > 0) {
        rafId = requestAnimationFrame(drawFrame);
      } else {
        isRunning = false;
      }
    };

    const startLoop = () => {
      if (!isRunning) {
        isRunning = true;
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    const onMouseMove = (e) => {
      const rect = section.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) return;

      const col = Math.floor(x / cellSize);
      const row = Math.floor(y / cellSize);
      const key = `${col},${row}`;

      // Keep hovered cube softly lit and gently touch adjacent ones on entry
      activeCells.set(key, 1);
      if (key !== lastCellKey) {
        lastCellKey = key;
        const neighbors = [
          `${col - 1},${row}`,
          `${col + 1},${row}`,
          `${col},${row - 1}`,
          `${col},${row + 1}`,
        ];
        for (const nk of neighbors) {
          const prev = activeCells.get(nk) || 0;
          if (prev < 0.28) activeCells.set(nk, 0.28);
        }
      }
      startLoop();
    };

    const onMouseLeave = () => {
      lastCellKey = null;
    };

    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(section);
    section.addEventListener("mousemove", onMouseMove, { passive: true });
    section.addEventListener("mouseleave", onMouseLeave, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      section.removeEventListener("mousemove", onMouseMove);
      section.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [sectionRef, palette, cellSize]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 z-0 pointer-events-none"
    />
  );
};

export default HeroInteractiveGrid;
