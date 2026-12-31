import React, { createContext, useContext, useState } from "react";
import { reorderSectionOrder } from "@/utils/section-order";

const SectionOrderItemContext = createContext(null);

export const useSectionOrderItem = () => useContext(SectionOrderItemContext);

export default function SortableSectionList({
  order = [],
  sections = {},
  onMove,
  onReorder,
  startIndex = 2,
  disabled = false,
}) {
  const [draggedKey, setDraggedKey] = useState(null);
  const [dragOverKey, setDragOverKey] = useState(null);

  const handleDragStart = (e, key) => {
    if (disabled) {
      e.preventDefault();
      return;
    }
    setDraggedKey(key);
    e.dataTransfer.effectAllowed = "move";
    try {
      e.dataTransfer.setData("text/plain", key);
    } catch { }
  };

  const handleDragOver = (e, key) => {
    if (!draggedKey || draggedKey === key || disabled) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    if (dragOverKey !== key) {
      setDragOverKey(key);
    }
  };

  const handleDrop = (e, targetKey) => {
    e.preventDefault();
    const sourceKey =
      draggedKey || (() => {
        try {
          return e.dataTransfer.getData("text/plain");
        } catch {
          return null;
        }
      })();

    setDraggedKey(null);
    setDragOverKey(null);

    if (!sourceKey || sourceKey === targetKey || disabled) return;

    if (onReorder) {
      const nextOrder = reorderSectionOrder(order, sourceKey, targetKey);
      if (nextOrder !== order) {
        onReorder(nextOrder);
      }
    }
  };

  const handleDragEnd = () => {
    setDraggedKey(null);
    setDragOverKey(null);
  };

  return (
    <>
      {order.map((key, idx) => {
        const node = sections[key];
        if (!node) return null;

        const isDragging = draggedKey === key;
        const isDragOver = dragOverKey === key && draggedKey !== key;

        const contextValue = {
          sectionKey: key,
          position: startIndex + idx,
          isFirst: idx === 0,
          isLast: idx === order.length - 1,
          disabled,
          isDragging,
          isDragOver,
          onMoveUp: () => onMove && onMove(key, "up"),
          onMoveDown: () => onMove && onMove(key, "down"),
        };

        return (
          <SectionOrderItemContext.Provider key={key} value={contextValue}>
            <div
              draggable={!disabled}
              onDragStart={(e) => handleDragStart(e, key)}
              onDragOver={(e) => handleDragOver(e, key)}
              onDragLeave={() => {
                if (dragOverKey === key) setDragOverKey(null);
              }}
              onDrop={(e) => handleDrop(e, key)}
              onDragEnd={handleDragEnd}
              className={`rounded-xl transition-all duration-200 ${
                isDragging
                  ? "opacity-50 scale-[0.99] ring-2 ring-dashed ring-amber-400/70"
                  : isDragOver
                  ? "ring-2 ring-amber-500 shadow-[0_0_0_4px_rgba(245,158,11,0.16)] -translate-y-0.5"
                  : ""
              }`}
            >
              {node}
            </div>
          </SectionOrderItemContext.Provider>
        );
      })}
    </>
  );
}
