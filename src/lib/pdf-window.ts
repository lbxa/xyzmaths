import { useLayoutEffect, useRef, useState, type RefObject } from "react";

// Both lists have a uniform row height within one edition. The two outside
// margins reserve the exact scroll distance of rows that aren't mounted.
export function usePdfWindow(
  ref: RefObject<HTMLElement | null>,
  count: number,
  destination: number | { number: number },
  onScrollPage?: (page: number) => void,
) {
  const target = typeof destination === "number" ? destination : destination.number;
  const [rows, setRows] = useState({ first: target, last: target, step: 0, width: 0 });
  const position = useRef(target - 0.5);
  const previous = useRef<typeof destination>(undefined);
  const measuredStep = useRef(0);
  const { first, last, step } = rows;

  useLayoutEffect(() => {
    const root = ref.current!;
    const row = root.firstElementChild!;
    const style = getComputedStyle(root);
    const gap = parseFloat(style.rowGap);
    const padding = parseFloat(style.paddingTop);
    let height = root.clientHeight;

    function update(top: number) {
      const first = Math.min(count, Math.max(1, Math.floor(top / step)));
      const last = Math.min(count, Math.ceil((top + height) / step) + 1);
      setRows(old => old.first === first && old.last === last ? old : { ...old, first, last });
    }

    function scroll() {
      if (!step || height !== root.clientHeight) return;
      const top = Math.max(0, root.scrollTop);
      position.current = (top + height / 2) / step;
      update(top);
      if (onScrollPage) {
        const middle = Math.min(count, Math.floor(position.current) + 1);
        const atEnd = top + height >= root.scrollHeight - 1;
        onScrollPage(top === 0 ? 1 : atEnd ? count : middle);
      }
    }

    function measure() {
      const rect = row.getBoundingClientRect();
      if (!rect.height) return;
      const stride = rect.height + gap;
      const width = Math.ceil(rect.width * Math.min(window.devicePixelRatio, 2));
      if (stride !== step || width !== rows.width) {
        setRows(old => ({ ...old, step: stride, width }));
      } else if (height !== root.clientHeight) {
        height = root.clientHeight;
        root.scrollTop = position.current * step - height / 2;
        scroll();
      }
    }

    if (step) {
      const start = (target - 1) * step;
      const center = start + padding + (step - gap - height) / 2;
      if (previous.current !== destination) {
        if (onScrollPage) {
          // Center sheets that fit. On taller sheets, centering can put all
          // the text on a sparsely printed page above the viewport.
          root.scrollTop = Math.min(start, center);
          root.scrollLeft = 0;
          if (document.getElementById("left-aside")?.inert) root.focus({ preventScroll: true });
        } else if (!previous.current) {
          root.scrollTop = center;
        } else if (start < root.scrollTop) {
          root.scrollTop = start;
        } else if (start + step - gap + 2 * padding > root.scrollTop + height) {
          root.scrollTop = Math.min(start, start + step - gap + 2 * padding - height);
        }
        previous.current = destination;
      } else if (measuredStep.current !== step) {
        root.scrollTop = position.current * step - height / 2;
      }
      measuredStep.current = step;
      scroll();
      root.addEventListener("scroll", scroll);
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    observer.observe(row);
    return () => {
      observer.disconnect();
      root.removeEventListener("scroll", scroll);
    };
  }, [ref, first, step, rows.width, count, target, destination, onScrollPage]);

  function margins(number: number) {
    return {
      marginBlockStart: number === first ? (first - 1) * step : undefined,
      marginBlockEnd: number === last ? (count - last) * step : undefined,
    };
  }
  return { first, last, width: rows.width, margins };
}
