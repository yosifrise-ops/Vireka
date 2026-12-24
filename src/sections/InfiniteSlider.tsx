import { useEffect, useRef, type RefObject } from 'react';
import { Link } from 'react-router-dom';
import { products, formatPrice } from '@/data/products';

const categoryLabels: Record<string, string> = {
  necklaces: 'گردنبند', earrings: 'گوشواره', rings: 'انگشتر', bracelets: 'دستبند'
};

const featuredProducts = products.filter((product) => product.tags.includes('silver925')).slice(0, 8);

type Pebble = {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
  radius: number;
  rotation: number;
  vertices: number[];
  color: string;
};

const FeaturedPebbles = ({ sectionRef }: { sectionRef: RefObject<HTMLElement | null> }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = motionPreference.matches;
    const context = canvas.getContext('2d', { alpha: true });
    if (!context) return;

    let width = 0;
    let height = 0;
    let frameId = 0;
    let particles: Pebble[] = [];
    const pointer = { x: 0, y: 0, strength: 0 };
    const colors = [
      'rgba(226,233,239,.22)',
      'rgba(181,193,204,.19)',
      'rgba(119,134,147,.18)',
      'rgba(239,243,247,.16)',
    ];

    const createPebble = (): Pebble => {
      const radius = .75 + Math.random() * 1.9;
      const sideCount = 5 + Math.floor(Math.random() * 3);
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        baseX: Math.random() * width,
        baseY: Math.random() * height,
        vx: 0,
        vy: 0,
        radius,
        rotation: Math.random() * Math.PI,
        vertices: Array.from({ length: sideCount }, () => .68 + Math.random() * .52),
        color: colors[Math.floor(Math.random() * colors.length)],
      };
    };

    const resize = () => {
      const bounds = section.getBoundingClientRect();
      width = Math.max(1, bounds.width);
      height = Math.max(1, section.offsetHeight);
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const count = Math.min(190, Math.max(width < 640 ? 65 : 85, Math.round((width * height) / 6200)));
      particles = Array.from({ length: count }, createPebble);
      if (frameId) cancelAnimationFrame(frameId);
      frameId = 0;
      context.clearRect(0, 0, width, height);
      particles.forEach(draw);
    };

    const draw = (particle: Pebble) => {
      context.save();
      context.translate(particle.x, particle.y);
      context.rotate(particle.rotation);
      context.beginPath();
      particle.vertices.forEach((scale, index) => {
        const angle = (Math.PI * 2 * index) / particle.vertices.length;
        const x = Math.cos(angle) * particle.radius * scale;
        const y = Math.sin(angle) * particle.radius * scale * .76;
        if (index === 0) context.moveTo(x, y);
        else context.lineTo(x, y);
      });
      context.closePath();
      context.fillStyle = particle.color;
      context.fill();
      context.strokeStyle = 'rgba(239,244,248,.16)';
      context.lineWidth = .55;
      context.stroke();
      context.restore();
    };

    const animate = () => {
      context.clearRect(0, 0, width, height);
      let keepAnimating = pointer.strength > .025;

      particles.forEach((particle) => {
        if (pointer.strength > .025) {
          const dx = particle.x - pointer.x;
          const dy = particle.y - pointer.y;
          const distance = Math.hypot(dx, dy) || .001;
          const influence = Math.max(0, 1 - distance / 138);
          if (influence > 0) {
            const force = influence * pointer.strength * .62;
            particle.vx += (dx / distance) * force;
            particle.vy += (dy / distance) * force;
          }
        }

        particle.vx += (particle.baseX - particle.x) * .012;
        particle.vy += (particle.baseY - particle.y) * .012;
        particle.vx *= .86;
        particle.vy *= .86;
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (Math.abs(particle.vx) > .025 || Math.abs(particle.vy) > .025 ||
            Math.abs(particle.baseX - particle.x) > .25 || Math.abs(particle.baseY - particle.y) > .25) {
          keepAnimating = true;
        }
        draw(particle);
      });

      pointer.strength *= .88;
      if (keepAnimating) frameId = window.requestAnimationFrame(animate);
      else frameId = 0;
    };

    const scheduleFrame = () => {
      if (!frameId) frameId = window.requestAnimationFrame(animate);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (prefersReducedMotion) return;
      const bounds = section.getBoundingClientRect();
      pointer.x = event.clientX - bounds.left;
      pointer.y = event.clientY - bounds.top;
      pointer.strength = 1;
      scheduleFrame();
    };

    const handlePointerLeave = () => {
      if (prefersReducedMotion) return;
      pointer.strength = 0;
      scheduleFrame();
    };

    const handleMotionPreferenceChange = (event: MediaQueryListEvent) => {
      prefersReducedMotion = event.matches;
      if (!prefersReducedMotion) return;

      // Freeze the decorative particles in a stable composition instead of
      // leaving a pending canvas loop running after the OS setting changes.
      pointer.strength = 0;
      if (frameId) window.cancelAnimationFrame(frameId);
      frameId = 0;
      particles.forEach((particle) => {
        particle.x = particle.baseX;
        particle.y = particle.baseY;
        particle.vx = 0;
        particle.vy = 0;
      });
      context.clearRect(0, 0, width, height);
      particles.forEach(draw);
    };

    const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    resizeObserver?.observe(section);
    window.addEventListener('resize', resize, { passive: true });
    section.addEventListener('pointermove', handlePointerMove, { passive: true });
    section.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    if (typeof motionPreference.addEventListener === 'function') {
      motionPreference.addEventListener('change', handleMotionPreferenceChange);
    } else {
      motionPreference.addListener(handleMotionPreferenceChange);
    }
    resize();

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener('resize', resize);
      section.removeEventListener('pointermove', handlePointerMove);
      section.removeEventListener('pointerleave', handlePointerLeave);
      if (typeof motionPreference.removeEventListener === 'function') {
        motionPreference.removeEventListener('change', handleMotionPreferenceChange);
      } else {
        motionPreference.removeListener(handleMotionPreferenceChange);
      }
      if (frameId) window.cancelAnimationFrame(frameId);
      context.clearRect(0, 0, width, height);
    };
  }, [sectionRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="maleka-featured-pebbles absolute inset-0 h-full w-full pointer-events-none"
    />
  );
};

const InfiniteSlider = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const marqueeRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const viewport = marqueeRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionPreference.matches;
    let frameId = 0;
    let previousTime = 0;
    let loopWidth = 0;
    let offset = 0;
    let dragging = false;
    let moved = false;
    let pointerId: number | null = null;
    let startX = 0;
    let startOffset = 0;
    let lastDragX = 0;
    const speed = 34; // px per second; slow, continuous product drift

    const measure = () => {
      // The second set duplicates the first, so half the track is one seamless loop.
      loopWidth = track.scrollWidth / 2;
      if (loopWidth > 0) offset = ((offset % loopWidth) + loopWidth) % loopWidth;
      render();
    };

    const render = () => {
      track.style.transform = `translate3d(${-offset}px, 0, 0)`;
    };

    const animate = (time: number) => {
      if (!previousTime) previousTime = time;
      const delta = Math.min(48, time - previousTime);
      previousTime = time;
      if (!dragging && !reducedMotion && loopWidth > 0) {
        offset = (offset + speed * delta / 1000) % loopWidth;
        render();
      }
      frameId = window.requestAnimationFrame(animate);
    };

    const startAnimation = () => {
      if (!frameId) {
        previousTime = 0;
        frameId = window.requestAnimationFrame(animate);
      }
    };

    const stopAnimation = () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      frameId = 0;
      previousTime = 0;
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      if (pointerId !== null) return;
      pointerId = event.pointerId;
      startX = event.clientX;
      lastDragX = event.clientX;
      startOffset = offset;
      moved = false;
      dragging = true;
      viewport.setPointerCapture?.(event.pointerId);
      viewport.classList.add('is-dragging');
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!dragging || event.pointerId !== pointerId) return;
      const deltaX = event.clientX - startX;
      if (Math.abs(deltaX) > 4) moved = true;
      if (!moved) return;
      event.preventDefault();
      lastDragX = event.clientX;
      if (loopWidth > 0) {
        offset = ((startOffset - deltaX) % loopWidth + loopWidth) % loopWidth;
        render();
      }
    };

    const finishDrag = (event: PointerEvent) => {
      if (event.pointerId !== pointerId) return;
      dragging = false;
      pointerId = null;
      viewport.classList.remove('is-dragging');
      if (viewport.hasPointerCapture?.(event.pointerId)) {
        viewport.releasePointerCapture(event.pointerId);
      }
      // A dragged card must not accidentally open its product page on pointer-up.
      if (moved) {
        const suppressClick = (clickEvent: MouseEvent) => {
          clickEvent.preventDefault();
          clickEvent.stopPropagation();
          viewport.removeEventListener('click', suppressClick, true);
        };
        viewport.addEventListener('click', suppressClick, true);
        window.setTimeout(() => viewport.removeEventListener('click', suppressClick, true), 0);
      }
      moved = false;
      if (!reducedMotion) startAnimation();
    };

    const onMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      if (reducedMotion) stopAnimation();
      else if (!dragging) startAnimation();
    };

    viewport.addEventListener('pointerdown', onPointerDown);
    viewport.addEventListener('pointermove', onPointerMove, { passive: false });
    viewport.addEventListener('pointerup', finishDrag);
    viewport.addEventListener('pointercancel', finishDrag);
    viewport.addEventListener('lostpointercapture', finishDrag);
    if (typeof motionPreference.addEventListener === 'function') {
      motionPreference.addEventListener('change', onMotionChange);
    } else {
      motionPreference.addListener(onMotionChange);
    }

    const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    resizeObserver?.observe(track);
    window.addEventListener('resize', measure, { passive: true });
    measure();
    if (!reducedMotion) startAnimation();

    return () => {
      stopAnimation();
      resizeObserver?.disconnect();
      window.removeEventListener('resize', measure);
      viewport.removeEventListener('pointerdown', onPointerDown);
      viewport.removeEventListener('pointermove', onPointerMove);
      viewport.removeEventListener('pointerup', finishDrag);
      viewport.removeEventListener('pointercancel', finishDrag);
      viewport.removeEventListener('lostpointercapture', finishDrag);
      if (typeof motionPreference.removeEventListener === 'function') {
        motionPreference.removeEventListener('change', onMotionChange);
      } else {
        motionPreference.removeListener(onMotionChange);
      }
    };
  }, []);

  return (
    <section ref={sectionRef} className="maleka-featured-section relative w-full max-w-full overflow-hidden py-16 sm:py-20">
      <FeaturedPebbles sectionRef={sectionRef} />
      <div className="section-padding relative z-10 mb-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5">
          <div>
            <span className="block text-[#C5D0D9] text-sm mb-2">منتخب نقره ملکا</span>
            <h2 className="text-3xl sm:text-4xl font-bold"><span className="gold-gradient">انتخاب‌های ویژه</span></h2>
            <p className="mt-3 max-w-2xl text-xs sm:text-sm leading-7 text-white/65">
              مجموعه‌ای از زیورآلات نقره ۹۲۵؛ قیمت‌ها نمونه و برآوردی‌اند و پیش از سفارش باید با وزن و موجودی واقعی تطبیق داده شوند.
            </p>
          </div>
          <Link to="/collections" className="text-[#C5D0D9] hover:text-white transition-colors whitespace-nowrap">مشاهده همه محصولات ←</Link>
        </div>
      </div>

      {featuredProducts.length > 0 ? (
        <div ref={marqueeRef} className="maleka-marquee relative z-10" dir="ltr" aria-label="انتخاب‌های ویژه؛ برای جابه‌جایی افقی بکشید">
          <div ref={trackRef} className="maleka-marquee-track">
            {[0, 1].map((setIndex) => (
              <div
                className="maleka-marquee-set"
                key={setIndex}
                aria-hidden={setIndex === 1}
              >
                {featuredProducts.map((product) => (
                  <Link
                    key={product.id + '-' + setIndex}
                    to={'/product/' + product.id}
                    aria-label={'مشاهده ' + product.name}
                    tabIndex={setIndex === 1 ? -1 : 0}
                    className="maleka-marquee-card group luxury-card"
                    draggable={false}
                  >
                    <div className="maleka-marquee-card-visual relative aspect-[4/5] overflow-hidden">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        onError={(event) => {
                          event.currentTarget.onerror = null;
                          event.currentTarget.src = '/images/hero-bg.jpg';
                        }}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                      <span className="maleka-photo-badge absolute top-3 right-3 rounded-full border border-[#aebbc6]/35 bg-black/55 px-3 py-1 text-[10px] text-[#e2e8ed]">نقره ۹۲۵</span>
                      <div className="maleka-photo-content absolute bottom-0 inset-x-0 p-4 text-right">
                        <p className="text-xs text-white/65 mb-1">{categoryLabels[product.category] || 'زیورآلات'}</p>
                        <h3 className="text-sm sm:text-base font-semibold leading-7 text-white line-clamp-2">{product.name}</h3>
                        <p className="mt-2 text-sm font-bold text-[#e2e8ed]">{formatPrice(product.price)}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <p className="section-padding relative z-10 text-white/60">محصولی برای نمایش در این بخش ثبت نشده است.</p>
      )}
    </section>
  );
};

export default InfiniteSlider;
