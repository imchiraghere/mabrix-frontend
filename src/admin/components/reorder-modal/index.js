import { useState, useEffect, useRef, useCallback } from "react";
import Modal from "../modal";
import Button from "../button";
import SortableGrid from "../sortable-grid";
import { CheckIcon, HashIcon } from "@animateicons/react/lucide";

const INITIAL_VISIBLE_COUNT = 30;
const VISIBLE_BATCH_SIZE = 30;

function ReorderBody({
  onClose,
  items,
  onSave,
  isSaving = false,
  title = "Update Sequence",
  subtitle = "Drag and drop the cards to set their order. They appear on the website in this exact order.",
  icon = HashIcon,
  renderCard,
  columns,
  masonry,
  maxWidth = "max-w-[96vw] xl:max-w-[90vw]",
  zIndex,
}) {
  const [draft, setDraft] = useState(items);
  const [visibleCount, setVisibleCount] = useState(() =>
    Math.min(INITIAL_VISIBLE_COUNT, items.length)
  );
  const scrollRef = useRef(null);
  const sentinelRef = useRef(null);

  useEffect(() => {
    setDraft((prev) => {
      const byId = new Map(items.map((item) => [String(item.id), item]));
      const seen = new Set();
      const next = [];

      prev.forEach((item) => {
        const key = String(item.id);
        const fresh = byId.get(key);
        if (fresh) {
          next.push(fresh);
          seen.add(key);
        }
      });

      items.forEach((item) => {
        const key = String(item.id);
        if (!seen.has(key)) {
          next.push(item);
        }
      });

      return next;
    });
  }, [items]);

  const loadMore = useCallback(() => {
    setVisibleCount((prev) => Math.min(prev + VISIBLE_BATCH_SIZE, draft.length));
  }, [draft.length]);

  useEffect(() => {
    if (visibleCount >= draft.length) return undefined;
    const root = scrollRef.current;
    const sentinel = sentinelRef.current;
    if (!root || !sentinel || typeof IntersectionObserver === "undefined") return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          loadMore();
        }
      },
      { root, rootMargin: "350px 0px", threshold: 0 }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [visibleCount, draft.length, loadMore]);

  const handleScroll = useCallback(() => {
    if (visibleCount >= draft.length) return;
    const el = scrollRef.current;
    if (!el) return;
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 350) {
      loadMore();
    }
  }, [visibleCount, draft.length, loadMore]);

  const visibleItems = draft.slice(0, visibleCount);
  const hasMore = visibleCount < draft.length;

  const handleGridChange = useCallback((reorderedVisible) => {
    setDraft((prev) =>
      reorderedVisible.length >= prev.length
        ? reorderedVisible
        : [...reorderedVisible, ...prev.slice(reorderedVisible.length)]
    );
  }, []);

  const isDirty = draft.some((item, idx) => String(item.id) !== String(items[idx]?.id));

  const handleSave = async () => {
    if (!isDirty) {
      onClose();
      return;
    }
    const result = await onSave(draft);
    if (result !== false) onClose();
  };

  return (
    <Modal
      isOpen
      onClose={onClose}
      title={title}
      subtitle={subtitle}
      icon={icon}
      maxWidth={maxWidth}
      zIndex={zIndex}
      footer={
        <>
          <Button variant="outline" size="sm" className="font-bold" onClick={onClose} disabled={isSaving}>
            Cancel
          </Button>
          <Button
            variant="primary"
            size="sm"
            className="font-bold"
            onClick={handleSave}
            disabled={isSaving || !isDirty}
            leftIcon={<CheckIcon size={14} />}
          >
            {isSaving ? "Saving Sequence..." : "Confirm & Update Sequence"}
          </Button>
        </>
      }
    >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-normal">
            Press and hold a card, drag it to the position you want and drop it. #1 appears first on the website.
          </p>
          {draft.length > INITIAL_VISIBLE_COUNT && (
            <span className="text-xs font-bold text-amber-600 dark:text-amber-400">
              Showing {visibleItems.length} of {draft.length}
            </span>
          )}
        </div>

        <div ref={scrollRef} onScroll={handleScroll} className="max-h-[75vh] overflow-y-auto p-1">
          <SortableGrid
            items={visibleItems}
            onChange={handleGridChange}
            disabled={isSaving}
            renderCard={renderCard}
            columns={columns}
            masonry={masonry}
          />
          {hasMore && (
            <div ref={sentinelRef} className="py-4 flex items-center justify-center gap-3">
              <span className="text-xs font-semibold text-slate-500">
                Scroll to load more ({draft.length - visibleItems.length} remaining)
              </span>
            </div>
          )}
        </div>
    </Modal>
  );
}

// Mounted only while open so the draft always starts from the latest `items`.
export default function ReorderModal({ isOpen, ...props }) {
  if (!isOpen) return null;
  return <ReorderBody {...props} />;
}
