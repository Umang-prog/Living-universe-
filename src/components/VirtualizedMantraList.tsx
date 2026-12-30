import {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from 'react';

interface VirtualizedMantraListProps<T> {
  items: readonly T[];
  getItemKey: (item: T) => string;
  scrollContainerRef: RefObject<HTMLDivElement | null>;
  estimatedItemHeight?: number;
  gap?: number;
  overscanPx?: number;
  virtualizeThreshold?: number;
  layoutResetKey?: string;
  className?: string;
  renderItem: (item: T, index: number) => ReactNode;
}

interface VirtualRowProps {
  rowKey: string;
  onMountNode: (key: string, node: HTMLDivElement) => void;
  onUnmountNode: (key: string, node: HTMLDivElement) => void;
  children: ReactNode;
}

const VirtualRow = memo(function VirtualRow({
  rowKey,
  onMountNode,
  onUnmountNode,
  children,
}: VirtualRowProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    onMountNode(rowKey, el);
    return () => {
      onUnmountNode(rowKey, el);
    };
  }, [rowKey, onMountNode, onUnmountNode]);

  return (
    <div ref={ref} data-vkey={rowKey}>
      {children}
    </div>
  );
});

function findStartIndex(offsets: Float64Array, targetY: number, count: number): number {
  let lo = 0;
  let hi = count - 1;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (offsets[mid + 1] < targetY) {
      lo = mid + 1;
    } else {
      hi = mid;
    }
  }
  return lo;
}

function findEndIndex(offsets: Float64Array, targetY: number, count: number): number {
  let lo = 0;
  let hi = count - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >>> 1;
    if (offsets[mid] <= targetY) {
      lo = mid;
    } else {
      hi = mid - 1;
    }
  }
  return lo;
}

/**
 * 120Hz-tuned variable-height windowed virtualizer for large Veda mantra lists.
 * - Uses flow-based paddingTop/paddingBottom spacers so dynamic card heights never overlap.
 * - Stable VirtualRow refs register once with ResizeObserver (zero re-observe churn).
 * - Coalesces scroll & ResizeObserver work into rAF and only triggers React renders when
 *   the visible window [start, end] actually shifts.
 * - Keeps ~8–14 cards live in DOM even for 1,900+ mantra Maṇḍalas / Kāṇḍas.
 */
export function VirtualizedMantraList<T>({
  items,
  getItemKey,
  scrollContainerRef,
  estimatedItemHeight = 360,
  gap = 28,
  overscanPx = 1200,
  virtualizeThreshold = 18,
  layoutResetKey = '',
  className = '',
  renderItem,
}: VirtualizedMantraListProps<T>) {
  const count = items.length;
  const shouldVirtualize = count > virtualizeThreshold;

  const listRef = useRef<HTMLDivElement | null>(null);
  const heightMapRef = useRef<Map<string, number>>(new Map());
  const measuredNodesRef = useRef<Map<HTMLElement, string>>(new Map());
  const observerRef = useRef<ResizeObserver | null>(null);
  const measureRafRef = useRef<number>(0);
  const scrollRafRef = useRef<number>(0);

  const [measureVersion, setMeasureVersion] = useState(0);
  const [range, setRange] = useState<{start: number; end: number}>(() => ({
    start: 0,
    end: Math.min(Math.max(0, count - 1), 14),
  }));

  // Reset cached item measurements when typography, layout mode, or section changes
  useEffect(() => {
    heightMapRef.current.clear();
    setRange({
      start: 0,
      end: Math.min(Math.max(0, count - 1), 14),
    });
    setMeasureVersion((v) => v + 1);
  }, [layoutResetKey, count]);

  // Prefix-sum offset table for O(log N) viewport window lookups
  const offsets = useMemo(() => {
    const table = new Float64Array(count + 1);
    const heights = heightMapRef.current;
    let y = 0;
    for (let i = 0; i < count; i++) {
      table[i] = y;
      const key = getItemKey(items[i]);
      const measured = heights.get(key);
      const h = measured !== undefined ? measured : estimatedItemHeight;
      y += h + (i < count - 1 ? gap : 0);
    }
    table[count] = y;
    return table;
    // measureVersion intentionally invalidates prefix sums when ResizeObserver records new heights
  }, [items, count, getItemKey, estimatedItemHeight, gap, measureVersion]);

  const offsetsRef = useRef<Float64Array>(offsets);
  offsetsRef.current = offsets;

  const computeWindow = useCallback(() => {
    if (!shouldVirtualize || count === 0) return;
    const scrollEl = scrollContainerRef.current;
    const listEl = listRef.current;
    if (!scrollEl || !listEl) return;

    const currentOffsets = offsetsRef.current;
    const scrollTop = scrollEl.scrollTop;
    const clientHeight = scrollEl.clientHeight || window.innerHeight;
    const listTop =
      listEl.getBoundingClientRect().top -
      scrollEl.getBoundingClientRect().top +
      scrollTop;

    const relTop = scrollTop - listTop;
    const minY = Math.max(0, relTop - overscanPx);
    const maxY = Math.max(0, relTop + clientHeight + overscanPx);

    const nextStart = findStartIndex(currentOffsets, minY, count);
    const nextEnd = Math.min(
      count - 1,
      Math.max(nextStart, findEndIndex(currentOffsets, maxY, count)),
    );

    setRange((prev) =>
      prev.start === nextStart && prev.end === nextEnd
        ? prev
        : {start: nextStart, end: nextEnd},
    );
  }, [shouldVirtualize, count, scrollContainerRef, overscanPx]);

  // Attach passive scroll + resize listeners to the reader scroll container
  useEffect(() => {
    if (!shouldVirtualize) return;
    const scrollEl = scrollContainerRef.current;
    if (!scrollEl) return;

    const scheduleCompute = () => {
      if (scrollRafRef.current) return;
      scrollRafRef.current = window.requestAnimationFrame(() => {
        scrollRafRef.current = 0;
        computeWindow();
      });
    };

    computeWindow();
    scrollEl.addEventListener('scroll', scheduleCompute, {passive: true});
    window.addEventListener('resize', scheduleCompute, {passive: true});

    return () => {
      if (scrollRafRef.current) {
        window.cancelAnimationFrame(scrollRafRef.current);
        scrollRafRef.current = 0;
      }
      scrollEl.removeEventListener('scroll', scheduleCompute);
      window.removeEventListener('resize', scheduleCompute);
    };
  }, [shouldVirtualize, scrollContainerRef, computeWindow]);

  // Re-sync visible window when prefix sums change after measurement
  useEffect(() => {
    if (!shouldVirtualize) return;
    computeWindow();
  }, [shouldVirtualize, offsets, computeWindow]);

  // Shared ResizeObserver for all currently mounted virtual rows
  useEffect(() => {
    if (!shouldVirtualize || typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver((entries) => {
      let changed = false;
      const heights = heightMapRef.current;
      for (const entry of entries) {
        const el = entry.target as HTMLElement;
        const key = measuredNodesRef.current.get(el);
        if (!key) continue;
        const boxHeight = entry.borderBoxSize?.[0]?.blockSize ?? entry.contentRect.height;
        const rounded = Math.round(boxHeight);
        if (rounded > 0) {
          const prev = heights.get(key);
          if (prev === undefined || Math.abs(prev - rounded) > 1.5) {
            heights.set(key, rounded);
            changed = true;
          }
        }
      }
      if (changed && !measureRafRef.current) {
        measureRafRef.current = window.requestAnimationFrame(() => {
          measureRafRef.current = 0;
          setMeasureVersion((v) => v + 1);
        });
      }
    });

    observerRef.current = observer;
    for (const el of measuredNodesRef.current.keys()) {
      observer.observe(el);
    }

    return () => {
      observer.disconnect();
      observerRef.current = null;
      if (measureRafRef.current) {
        window.cancelAnimationFrame(measureRafRef.current);
        measureRafRef.current = 0;
      }
    };
  }, [shouldVirtualize]);

  const handleMountNode = useCallback((key: string, node: HTMLDivElement) => {
    measuredNodesRef.current.set(node, key);
    observerRef.current?.observe(node);
  }, []);

  const handleUnmountNode = useCallback((_key: string, node: HTMLDivElement) => {
    observerRef.current?.unobserve(node);
    measuredNodesRef.current.delete(node);
  }, []);

  if (!shouldVirtualize) {
    return (
      <div className={className || 'flex flex-col'} style={{gap: `${gap}px`}}>
        {items.map((item, idx) => (
          <div key={getItemKey(item)}>{renderItem(item, idx)}</div>
        ))}
      </div>
    );
  }

  const safeStart = Math.max(0, Math.min(range.start, count - 1));
  const safeEnd = Math.max(safeStart, Math.min(range.end, count - 1));
  const totalHeight = offsets[count] || 0;
  const topPadding = offsets[safeStart] || 0;
  const renderedSpanEnd =
    safeEnd < count - 1 ? offsets[safeEnd + 1] - gap : totalHeight;
  const bottomPadding = Math.max(0, totalHeight - renderedSpanEnd);

  const visibleSlice: ReactNode[] = [];
  for (let i = safeStart; i <= safeEnd; i++) {
    const item = items[i];
    const key = getItemKey(item);
    visibleSlice.push(
      <VirtualRow
        key={key}
        rowKey={key}
        onMountNode={handleMountNode}
        onUnmountNode={handleUnmountNode}
      >
        {renderItem(item, i)}
      </VirtualRow>,
    );
  }

  return (
    <div
      ref={listRef}
      className={className || 'flex flex-col'}
      style={{
        gap: `${gap}px`,
        paddingTop: `${topPadding}px`,
        paddingBottom: `${bottomPadding}px`,
      }}
    >
      {visibleSlice}
    </div>
  );
}
