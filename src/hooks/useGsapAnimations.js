import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const useGsapReveal = (ref, options = {}) => {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const {
      direction = 'up',
      distance = 50,
      duration = 0.8,
      delay = 0,
      ease = 'power3.out',
      stagger = 0,
      trigger = el,
      start = 'top 85%',
    } = options;

    let x = 0;
    let y = 0;

    if (direction === 'up') y = distance;
    if (direction === 'down') y = -distance;
    if (direction === 'left') x = distance;
    if (direction === 'right') x = -distance;

    const animation = gsap.fromTo(
      el.children && stagger > 0 ? el.children : el,
      {
        opacity: 0,
        x,
        y,
      },
      {
        opacity: 1,
        x: 0,
        y: 0,
        duration,
        delay,
        ease,
        stagger,
        scrollTrigger: {
          trigger: trigger,
          start: start,
          toggleActions: 'play none none reverse',
        },
      }
    );

    return () => {
      if (animation) animation.kill();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [ref, options]);
};

export const useGsapParallax = (ref, options = {}) => {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const { speed = 0.5, start = 'top bottom', end = 'bottom top' } = options;

    const animation = gsap.to(el, {
      y: () => (window.innerHeight - el.getBoundingClientRect().top) * speed,
      ease: 'none',
      scrollTrigger: {
        trigger: el,
        start,
        end,
        scrub: true,
      },
    });

    return () => {
      if (animation) animation.kill();
    };
  }, [ref, options]);
};
