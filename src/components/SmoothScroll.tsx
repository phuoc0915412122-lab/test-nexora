import React, { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollProps {
  children: React.ReactNode;
}

export const SmoothScroll: React.FC<SmoothScrollProps> = ({ children }) => {
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return;
    }

    // Khởi tạo Lenis với quán tính vật lý (Momentum Scrolling) êm dịu, không autoResize để tránh nhảy cuộn về 0 khi mở dropdown/gõ tìm kiếm
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Exponential decay curve
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.0,
      syncTouch: false,
      autoResize: false,
      prevent: (node) =>
        Boolean(node?.closest?.('textarea, input, select, [contenteditable="true"], [data-lenis-prevent]'))
    });

    // Đồng bộ trạng thái cuộn với GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    // Vòng lặp RAF độc lập dùng performance.now() chuẩn xác của trình duyệt
    let rafId: number;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // Tự động căn chỉnh kích thước scroll buffer khi zoom, resize cửa sổ hoặc nội dung đổi chiều cao
    let resizeDebounceId: number | null = null;
    const handleResize = () => {
      if (resizeDebounceId !== null) window.clearTimeout(resizeDebounceId);
      resizeDebounceId = window.setTimeout(() => {
        lenis.resize();
      }, 120);
    };
    window.addEventListener('resize', handleResize, { passive: true });
    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && document.body) {
      resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(document.body);
    }

    // Gắn Lenis vào biến toàn cục để các component (Canvas, Parallax) đồng bộ vị trí cuộn
    (window as any).__lenis = lenis;

    return () => {
      if (resizeDebounceId !== null) window.clearTimeout(resizeDebounceId);
      resizeObserver?.disconnect();
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(rafId);
      lenis.destroy();
      delete (window as any).__lenis;
    };
  }, []);

  return <>{children}</>;
};
