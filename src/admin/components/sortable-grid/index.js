import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  closestCenter,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  rectSortingStrategy,
  sortableKeyboardCoordinates,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import RenderImage from "../render-image";
import { GripVerticalIcon } from "@animateicons/react/lucide";


const DEFAULT_COLUMNS = "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

const getMasonryCols = (width) => {
  if (!width || width >= 900) return 4;
  if (width >= 560) return 3;
  return 2;
};

const MASONRY_ASPECT_RATIOS = [
  { cls: "aspect-[4/5]", ratio: 5 / 4 },
  { cls: "aspect-[16/11]", ratio: 11 / 16 },
  { cls: "aspect-[3/4]", ratio: 4 / 3 },
  { cls: "aspect-square", ratio: 1 },
  { cls: "aspect-[16/10]", ratio: 10 / 16 },
  { cls: "aspect-[4/5]", ratio: 5 / 4 },
  { cls: "aspect-[3/2]", ratio: 2 / 3 },
  { cls: "aspect-[3/4]", ratio: 4 / 3 },
  { cls: "aspect-square", ratio: 1 },
  { cls: "aspect-[16/11]", ratio: 11 / 16 },
  { cls: "aspect-[4/5]", ratio: 5 / 4 },
  { cls: "aspect-[16/10]", ratio: 10 / 16 },
];

const buildBalancedMasonryBuckets = (items, colCount) => {
  const count = Math.max(1, colCount);
  const cols = Array.from({ length: count }, () => []);
  const layoutByIndex = Array(items.length);
  const heights = Array(count).fill(0);
  const gapNorm = count === 3 ? 0.075 : 0.065;
  const total = items.length;
  const tailSize = count > 1 && total > 0 ? Math.min(total, count * 2) : 0;
  const tailStart = total - tailSize;

  for (let index = 0; index < tailStart; index++) {
    let minCol = 0;
    for (let c = 1; c < count; c++) {
      if (heights[c] < heights[minCol]) minCol = c;
    }
    const preset = MASONRY_ASPECT_RATIOS[index % MASONRY_ASPECT_RATIOS.length];
    const layout = { aspectClass: preset.cls, aspectStyle: undefined };
    layoutByIndex[index] = layout;
    cols[minCol].push({ item: items[index], index, ...layout });
    heights[minCol] += preset.ratio + gapNorm;
  }

  if (tailSize > 0) {
    if (count > 1) {
      const simHeights = [...heights];
      const tailPlacements = [];
      const lastInCol = Array(count).fill(-1);

      for (let index = tailStart; index < total; index++) {
        let minCol = 0;
        for (let c = 1; c < count; c++) {
          if (simHeights[c] < simHeights[minCol]) minCol = c;
        }
        const preset = MASONRY_ASPECT_RATIOS[index % MASONRY_ASPECT_RATIOS.length];
        tailPlacements.push({ index, col: minCol, preset });
        lastInCol[minCol] = index;
        simHeights[minCol] += preset.ratio + gapNorm;
      }

      for (const entry of tailPlacements) {
        if (entry.index !== lastInCol[entry.col]) {
          const layout = { aspectClass: entry.preset.cls, aspectStyle: undefined };
          layoutByIndex[entry.index] = layout;
          cols[entry.col].push({ item: items[entry.index], index: entry.index, ...layout });
          heights[entry.col] += entry.preset.ratio + gapNorm;
        }
      }

      let minPossible = 0;
      let maxPossible = Infinity;
      for (let c = 0; c < count; c++) {
        if (lastInCol[c] === -1) {
          minPossible = Math.max(minPossible, heights[c]);
        } else {
          minPossible = Math.max(minPossible, heights[c] + 0.56 + gapNorm);
          maxPossible = Math.min(maxPossible, heights[c] + 1.45 + gapNorm);
        }
      }
      const targetH = Math.max(
        minPossible,
        Math.min(maxPossible, (minPossible + maxPossible) / 2)
      );

      for (const entry of tailPlacements) {
        if (entry.index === lastInCol[entry.col]) {
          const neededRatio = Math.max(
            0.56,
            Math.min(1.45, targetH - heights[entry.col] - gapNorm)
          );
          const layout = {
            aspectClass: "",
            aspectStyle: { aspectRatio: (1 / neededRatio).toFixed(4) },
          };
          layoutByIndex[entry.index] = layout;
          cols[entry.col].push({ item: items[entry.index], index: entry.index, ...layout });
          heights[entry.col] += neededRatio + gapNorm;
        }
      }
    } else {
      for (let index = tailStart; index < total; index++) {
        const preset = MASONRY_ASPECT_RATIOS[index % MASONRY_ASPECT_RATIOS.length];
        const layout = { aspectClass: preset.cls, aspectStyle: undefined };
        layoutByIndex[index] = layout;
        cols[0].push({ item: items[index], index, ...layout });
      }
    }
  }

  return { buckets: cols, layoutByIndex };
};

const DefaultCard = ({ item, index, showPosition }) => (
  <>
    <div className="relative w-full aspect-[16/10] bg-slate-100 dark:bg-slate-900 overflow-hidden">
      {item.image ? (
        <RenderImage
          fileKey={item.image}
          alt={item.title}
          loading="lazy"
          className="w-full h-full object-cover pointer-events-none"
        />
      ) : (
        <div className="w-full h-full bg-slate-100 dark:bg-slate-800" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
      {showPosition && (
        <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 font-black text-xs shadow-md">
          #{index + 1}
        </span>
      )}
      <span className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-slate-950/70 text-white backdrop-blur-md">
        <GripVerticalIcon size={14} />
      </span>
    </div>
    <div className="p-3 min-w-0">
      <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate" title={item.title}>
        {item.title}
        {item.isCurrent && (
          <span className="ml-2 align-middle px-1.5 py-0.5 rounded-md bg-amber-500 text-slate-950 text-[10px] font-black uppercase">
            This card
          </span>
        )}
      </h4>
      {item.subtitle && (
        <p className="text-[11px] font-mono text-amber-700 dark:text-amber-400 truncate">{item.subtitle}</p>
      )}
    </div>
  </>
);

const SortableCard = ({ item, index, disabled, showPosition, renderCard, aspectClass, aspectStyle }) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: String(item.id),
    disabled,
  });

  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
  };

  const cls = [
    "relative flex flex-col rounded-2xl border overflow-hidden bg-white dark:bg-[#0c102c] select-none touch-manipulation transition-shadow [&_img]:pointer-events-none [&_video]:pointer-events-none",
    disabled ? "cursor-not-allowed opacity-70" : "cursor-grab active:cursor-grabbing",
    item.isCurrent
      ? "border-amber-500 ring-2 ring-amber-500/40"
      : "border-slate-200/90 dark:border-slate-800 hover:border-amber-500/50",
    isDragging ? "opacity-30 ring-2 ring-amber-400/70 shadow-none" : "shadow-sm",
  ].join(" ");

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cls}
      onDragStart={(e) => e.preventDefault()}
      {...attributes}
      {...listeners}
    >
      {renderCard ? (
        renderCard(item, index, { isDragging, aspectClass, aspectStyle })
      ) : (
        <DefaultCard item={item} index={index} showPosition={showPosition} />
      )}
    </div>
  );
};

export const buildSequenceUpdates = (items) =>
  (items || []).map((it, idx) => ({ id: it.id, sequence: idx + 1 }));

export default function SortableGrid({
  items = [],
  onChange,
  disabled = false,
  columns,
  masonry = false,
  showPosition = true,
  renderCard,
  className = "",
}) {
  const containerRef = useRef(null);
  const [activeId, setActiveId] = useState(null);
  const [activeWidth, setActiveWidth] = useState(null);
  const [masonryCols, setMasonryCols] = useState(4);

  useEffect(() => {
    if (!masonry) return undefined;
    const node = containerRef.current;
    if (!node) return undefined;

    const updateCols = () => {
      setMasonryCols(getMasonryCols(node.clientWidth));
    };
    updateCols();

    if (typeof ResizeObserver === "undefined") return undefined;
    const observer = new ResizeObserver(updateCols);
    observer.observe(node);
    return () => observer.disconnect();
  }, [masonry]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 150, tolerance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const ids = items.map((i) => String(i.id));
  const activeIndex = activeId ? ids.indexOf(String(activeId)) : -1;
  const activeItem = activeIndex >= 0 ? items[activeIndex] : null;

  const handleDragStart = ({ active }) => {
    setActiveId(String(active.id));
    const width = active.rect?.current?.initial?.width;
    setActiveWidth(width || null);
  };

  const handleDragEnd = ({ active, over }) => {
    setActiveId(null);
    setActiveWidth(null);
    if (!over || String(active.id) === String(over.id)) return;
    const oldIndex = ids.indexOf(String(active.id));
    const newIndex = ids.indexOf(String(over.id));
    if (oldIndex < 0 || newIndex < 0) return;
    onChange(arrayMove(items, oldIndex, newIndex));
  };

  const handleDragCancel = () => {
    setActiveId(null);
    setActiveWidth(null);
  };

  const masonryData = masonry
    ? buildBalancedMasonryBuckets(items, masonryCols)
    : null;
  const buckets = masonryData?.buckets || null;
  const activeLayout =
    masonryData && activeIndex >= 0 ? masonryData.layoutByIndex[activeIndex] : null;

  const overlayContent =
    activeItem && typeof document !== "undefined"
      ? createPortal(
        <DragOverlay zIndex={1200} dropAnimation={null}>
          <div
            style={{ width: activeWidth ? `${activeWidth}px` : undefined }}
            className="relative flex flex-col rounded-2xl border-2 border-amber-500 overflow-hidden bg-white dark:bg-[#0c102c] shadow-2xl ring-2 ring-amber-500/40 scale-[1.03] cursor-grabbing select-none [&_img]:pointer-events-none [&_video]:pointer-events-none"
          >
            {renderCard ? (
              renderCard(activeItem, activeIndex, {
                isDragging: true,
                aspectClass: activeLayout?.aspectClass,
                aspectStyle: activeLayout?.aspectStyle,
              })
            ) : (
              <DefaultCard item={activeItem} index={activeIndex} showPosition={showPosition} />
            )}
          </div>
        </DragOverlay>,
        document.body,
      )
      : null;

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <SortableContext items={ids} strategy={rectSortingStrategy}>
        <div ref={containerRef} className={className}>
          {masonry ? (
            <div
              className="grid gap-4 items-start"
              style={{ gridTemplateColumns: `repeat(${masonryCols}, minmax(0, 1fr))` }}
            >
              {buckets.map((colItems, colIdx) => (
                <div key={colIdx} className="flex flex-col gap-4 min-w-0">
                  {colItems.map(({ item, index, aspectClass, aspectStyle }) => (
                    <SortableCard
                      key={String(item.id)}
                      item={item}
                      index={index}
                      disabled={disabled}
                      showPosition={showPosition}
                      renderCard={renderCard}
                      aspectClass={aspectClass}
                      aspectStyle={aspectStyle}
                    />
                  ))}
                </div>
              ))}
            </div>
          ) : (
            <div className={`grid gap-4 ${columns || DEFAULT_COLUMNS}`}>
              {items.map((item, index) => (
                <SortableCard
                  key={String(item.id)}
                  item={item}
                  index={index}
                  disabled={disabled}
                  showPosition={showPosition}
                  renderCard={renderCard}
                />
              ))}
            </div>
          )}
        </div>
      </SortableContext>
      {overlayContent}
    </DndContext>
  );
}
