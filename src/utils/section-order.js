export function resolveSectionOrder(savedOrder, defaultOrder = []) {
  const valid = new Set(defaultOrder);
  const seen = new Set();
  const ordered = [];

  if (Array.isArray(savedOrder)) {
    for (const key of savedOrder) {
      if (valid.has(key) && !seen.has(key)) {
        seen.add(key);
        ordered.push(key);
      }
    }
  }

  for (const key of defaultOrder) {
    if (!seen.has(key)) {
      seen.add(key);
      ordered.push(key);
    }
  }

  return ordered;
}

export function moveSectionInOrder(currentOrder, key, direction) {
  const idx = currentOrder.indexOf(key);
  if (idx === -1) return currentOrder;
  const targetIdx = direction === "up" ? idx - 1 : idx + 1;
  if (targetIdx < 0 || targetIdx >= currentOrder.length) return currentOrder;

  const next = [...currentOrder];
  const temp = next[idx];
  next[idx] = next[targetIdx];
  next[targetIdx] = temp;
  return next;
}

export function reorderSectionOrder(currentOrder, fromKey, toKey) {
  if (!fromKey || !toKey || fromKey === toKey) return currentOrder;
  const fromIdx = currentOrder.indexOf(fromKey);
  const toIdx = currentOrder.indexOf(toKey);
  if (fromIdx === -1 || toIdx === -1) return currentOrder;

  const next = [...currentOrder];
  const [moved] = next.splice(fromIdx, 1);
  next.splice(toIdx, 0, moved);
  return next;
}
