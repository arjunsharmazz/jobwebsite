import { useMemo, useRef } from 'react';
import { Button } from './Button.jsx';

export function Carousel({ items, renderItem, ariaLabel = 'Carousel' }) {
  const scrollerRef = useRef(null);
  const id = useMemo(
    () => `c_${Math.random().toString(16).slice(2)}`,
    [],
  );

  const scrollByCard = (dir) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector('[data-card]');
    const w = card ? card.getBoundingClientRect().width : 280;
    el.scrollBy({ left: dir * (w + 16), behavior: 'smooth' });
  };

  return (
    <div aria-label={ariaLabel} className="relative">
      <div className="absolute right-0 top-0 hidden gap-2 md:flex">
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={() => scrollByCard(-1)}
          aria-controls={id}
        >
          ‹
        </Button>
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={() => scrollByCard(1)}
          aria-controls={id}
        >
          ›
        </Button>
      </div>

      <div
        id={id}
        ref={scrollerRef}
        className="mt-3 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((it, idx) => (
          <div
            key={it?.id ?? idx}
            data-card
            className="min-w-[260px] snap-start md:min-w-[280px]"
          >
            {renderItem(it, idx)}
          </div>
        ))}
      </div>
    </div>
  );
}

