"use client";

export interface CookiePose {
  x: number;
  y: number;
  scale: number;
  rotation: number;
  opacity: number;
}

type PoseListener = (pose: CookiePose) => void;

const listeners = new Set<PoseListener>();

let currentPose: CookiePose = {
  x: -200,
  y: -200,
  scale: 1,
  rotation: 0,
  opacity: 0,
};

export function setCookiePose(partial: Partial<CookiePose>) {
  currentPose = { ...currentPose, ...partial };
  listeners.forEach((listener) => listener(currentPose));
}

export function subscribeCookiePose(listener: PoseListener): () => void {
  listeners.add(listener);
  listener(currentPose);
  return () => {
    listeners.delete(listener);
  };
}

export function getElementViewportCenter(el: HTMLElement): { x: number; y: number } {
  const rect = el.getBoundingClientRect();
  return {
    x: rect.left + rect.width / 2,
    y: rect.top + rect.height / 2,
  };
}

export function getSvgPathPointInViewport(
  svg: SVGSVGElement,
  path: SVGPathElement,
  progress: number
): { x: number; y: number } {
  const clamped = Math.max(0, Math.min(1, progress));
  const length = path.getTotalLength();
  const point = path.getPointAtLength(clamped * length);
  const viewBox = svg.viewBox.baseVal;
  const rect = svg.getBoundingClientRect();
  const vbWidth = viewBox && viewBox.width > 0 ? viewBox.width : rect.width || 1;
  const vbHeight = viewBox && viewBox.height > 0 ? viewBox.height : rect.height || 1;
  const vbX = viewBox ? viewBox.x : 0;
  const vbY = viewBox ? viewBox.y : 0;

  return {
    x: rect.left + ((point.x - vbX) / vbWidth) * rect.width,
    y: rect.top + ((point.y - vbY) / vbHeight) * rect.height,
  };
}
