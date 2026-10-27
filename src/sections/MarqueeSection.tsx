import React, { useEffect, useRef, useState, useCallback } from 'react';

interface TechnicalHighlight {
  domain: string;
  name: string;
  metric: string;
}

const STREAM_ITEMS: TechnicalHighlight[] = [
  { domain: 'SYSTEMS RAG', name: 'Kiyo AI', metric: '9+ Languages • BM25 + Reciprocal Rank Fusion' },
  { domain: 'AGENT COORDINATION', name: 'Quorum', metric: 'Concurrency Locks • 80 Concurrency Tests' },
  { domain: 'OPEN SOURCE', name: 'Apache Polaris', metric: 'Merged PR • Metrics Persistence & Lifecycle' },
  { domain: 'OFFLINE ARCHITECTURE', name: 'KiranaFlow', metric: 'On-Device AI • Tamil & Tanglish Voice POS' },
  { domain: 'HACKATHONS', name: 'YC Fall x Moss', metric: 'Zero Latency Builder Sprint' },
  { domain: 'ALGORITHMS', name: 'LeetCode', metric: '230+ Solved • Concurrency & Data Structures' },
  { domain: 'RESEARCH', name: 'IJSREM 2026', metric: 'Exercise Pose Estimation & AI Feedback System' },
  { domain: 'RESEARCH', name: 'IJRPR 2025', metric: 'Timetable Generator Using NEP Guidelines' },
  { domain: 'STUDIO', name: 'Studio Hexraei', metric: 'Full-Stack Architecture & Production Deliveries' },
];

// Tripled to create seamless infinite loop buffer
const TICKER_ITEMS = [...STREAM_ITEMS, ...STREAM_ITEMS, ...STREAM_ITEMS, ...STREAM_ITEMS];

const MarqueeSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [isDragging, setIsDragging] = useState(false);

  // Position and drag tracking refs (to avoid React re-render lag at 60fps)
  const offsetRef = useRef(0);
  const isDraggingRef = useRef(false);
  const isHoveredRef = useRef(false);
  const startXRef = useRef(0);
  const startOffsetRef = useRef(0);
  const totalWidthRef = useRef(0);
  const animFrameIdRef = useRef<number | null>(null);

  // Calculate half-width for seamless modulo wrapping
  const updateMetrics = useCallback(() => {
    if (trackRef.current) {
      // Half width since we have duplicated the items
      totalWidthRef.current = trackRef.current.scrollWidth / 2;
    }
  }, []);

  useEffect(() => {
    updateMetrics();
    window.addEventListener('resize', updateMetrics);
    return () => window.removeEventListener('resize', updateMetrics);
  }, [updateMetrics]);

  // Continuous auto-sliding animation loop
  useEffect(() => {
    let lastTime = performance.now();

    const animate = (time: number) => {
      const delta = (time - lastTime) / 1000;
      lastTime = time;

      // Base auto-slide speed: ~40px per second, slowed on hover, paused while actively dragging
      if (!isDraggingRef.current && totalWidthRef.current > 0) {
        const speed = isHoveredRef.current ? 15 : 42;
        offsetRef.current -= speed * delta;

        // Wrap around seamlessly
        if (offsetRef.current <= -totalWidthRef.current) {
          offsetRef.current += totalWidthRef.current;
        } else if (offsetRef.current > 0) {
          offsetRef.current -= totalWidthRef.current;
        }

        if (trackRef.current) {
          trackRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
        }
      }

      animFrameIdRef.current = requestAnimationFrame(animate);
    };

    animFrameIdRef.current = requestAnimationFrame(animate);

    return () => {
      if (animFrameIdRef.current) {
        cancelAnimationFrame(animFrameIdRef.current);
      }
    };
  }, []);

  // Mouse / Touch Drag Handlers for slideability
  const handleDragStart = (clientX: number) => {
    isDraggingRef.current = true;
    setIsDragging(true);
    startXRef.current = clientX;
    startOffsetRef.current = offsetRef.current;
  };

  const handleDragMove = (clientX: number) => {
    if (!isDraggingRef.current) return;
    const dx = clientX - startXRef.current;
    let newOffset = startOffsetRef.current + dx;

    // Loop bounds wrap
    if (totalWidthRef.current > 0) {
      if (newOffset <= -totalWidthRef.current) {
        newOffset += totalWidthRef.current;
        startXRef.current = clientX;
        startOffsetRef.current = newOffset;
      } else if (newOffset > 0) {
        newOffset -= totalWidthRef.current;
        startXRef.current = clientX;
        startOffsetRef.current = newOffset;
      }
    }

    offsetRef.current = newOffset;
    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(${newOffset}px, 0, 0)`;
    }
  };

  const handleDragEnd = () => {
    isDraggingRef.current = false;
    setIsDragging(false);
  };

  // Wheel horizontal sliding support
  const handleWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) {
      const delta = e.deltaX || e.deltaY;
      offsetRef.current -= delta;
      if (totalWidthRef.current > 0) {
        if (offsetRef.current <= -totalWidthRef.current) {
          offsetRef.current += totalWidthRef.current;
        } else if (offsetRef.current > 0) {
          offsetRef.current -= totalWidthRef.current;
        }
      }
      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
      }
    }
  };

  return (
    <section
      ref={containerRef}
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
        handleDragEnd();
      }}
      onWheel={handleWheel}
      onMouseDown={(e) => handleDragStart(e.clientX)}
      onMouseMove={(e) => handleDragMove(e.clientX)}
      onMouseUp={handleDragEnd}
      onTouchStart={(e) => handleDragStart(e.touches[0].clientX)}
      onTouchMove={(e) => handleDragMove(e.touches[0].clientX)}
      onTouchEnd={handleDragEnd}
      aria-label="Slideable Technical Highlights Ticker"
      className={`py-5 sm:py-6 overflow-hidden relative border-y border-[#26211C]/60 bg-[#110F0D]/60 backdrop-blur-sm select-none ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
    >
      {/* Subtle edge fade overlays */}
      <div className="absolute top-0 bottom-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#0E0D0C]/80 to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#0E0D0C]/80 to-transparent z-10 pointer-events-none" />

      {/* Slideable continuous ticker track */}
      <div
        ref={trackRef}
        className="flex items-center gap-8 sm:gap-12 whitespace-nowrap will-change-transform"
      >
        {TICKER_ITEMS.map((item, i) => (
          <div
            key={i}
            className="inline-flex items-center gap-3 sm:gap-4 flex-shrink-0 transition-opacity duration-200 hover:opacity-100"
          >
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#C99B6D] px-2.5 py-0.5 rounded bg-[#1C1814] border border-[#C99B6D]/20 shadow-sm pointer-events-none">
              {item.domain}
            </span>
            <span className="text-xs sm:text-sm font-semibold tracking-wide text-[#F4EFEA] font-mono pointer-events-none">
              {item.name}
            </span>
            <span className="text-xs text-[#A59B8F] font-jakarta hidden xs:inline pointer-events-none">
              {item.metric}
            </span>
            <span className="text-[#C99B6D]/40 text-xs pl-4 sm:pl-6 select-none font-mono pointer-events-none">
              ◆
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MarqueeSection;
