"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
} from "react";
import Link, { LinkProps } from "next/link";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const GREETINGS = [
  "Hello",
  "Bonjour",
  "Hola",
  "こんにちは",
  "مرحبا",
  "안녕하세요",
] as const;

interface TransitionContextValue {
  navigateWithCurtain: (href: string, label?: string) => void;
}

const TransitionContext = createContext<TransitionContextValue>({
  navigateWithCurtain: () => {},
});

export function usePageTransition() {
  return useContext(TransitionContext);
}

export function PageTransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  const curtainRef = useRef<HTMLDivElement | null>(null);
  const topDomeRef = useRef<HTMLDivElement | null>(null);
  const bottomDomeRef = useRef<HTMLDivElement | null>(null);
  const wordWrapRef = useRef<HTMLDivElement | null>(null);
  const wordRef = useRef<HTMLSpanElement | null>(null);

  const isTransitioningRef = useRef(false);
  const pendingHrefRef = useRef<string | null>(null);
  const safetyTimerRef = useRef<number | null>(null);

  const dismissCurtain = useCallback(() => {
    const curtain = curtainRef.current;
    const bottomDome = bottomDomeRef.current;
    const topDome = topDomeRef.current;
    const wordWrap = wordWrapRef.current;

    if (!curtain) {
      isTransitioningRef.current = false;
      pendingHrefRef.current = null;
      return;
    }

    if (safetyTimerRef.current) {
      window.clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(curtain, { display: "none", pointerEvents: "none" });
        isTransitioningRef.current = false;
        pendingHrefRef.current = null;
      },
    });

    if (topDome) {
      tl.set(topDome, { height: 0 }, 0);
    }
    if (wordWrap) {
      tl.to(wordWrap, { opacity: 0, y: -24, duration: 0.28, ease: "power2.in" }, 0);
    }
    tl.to(
      curtain,
      {
        yPercent: -100,
        duration: 0.68,
        ease: "power4.inOut",
      },
      0.06
    );
    if (bottomDome) {
      tl.to(
        bottomDome,
        {
          height: 0,
          duration: 0.68,
          ease: "power4.inOut",
        },
        0.06
      );
    }
  }, []);

  // Initial multilingual greeting preloader (runs once on initial document load)
  useGSAP(
    () => {
      const curtain = curtainRef.current;
      const bottomDome = bottomDomeRef.current;
      const topDome = topDomeRef.current;
      const wordWrap = wordWrapRef.current;
      const wordEl = wordRef.current;
      if (!curtain || !wordWrap || !wordEl) return;

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        gsap.set(curtain, { display: "none", pointerEvents: "none" });
        return;
      }

      isTransitioningRef.current = true;
      const isMobile = window.innerWidth < 640;

      gsap.set(curtain, { display: "flex", yPercent: 0, pointerEvents: "auto" });
      if (topDome) gsap.set(topDome, { height: 0 });
      if (bottomDome) gsap.set(bottomDome, { height: isMobile ? 44 : 84 });
      wordEl.textContent = GREETINGS[0];
      gsap.set(wordWrap, { opacity: 0, y: 14 });

      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(curtain, { display: "none", pointerEvents: "none" });
          isTransitioningRef.current = false;
        },
      });

      // Hello fade in
      tl.to(wordWrap, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out" });
      tl.to({}, { duration: 0.28 });

      // Bonjour -> Hola -> こんにちは -> مرحبا
      for (let i = 1; i < GREETINGS.length - 1; i += 1) {
        const nextWord = GREETINGS[i];
        tl.call(() => {
          if (wordRef.current) wordRef.current.textContent = nextWord;
        });
        tl.to({}, { duration: 0.21 });
      }

      // Final Korean greeting ("안녕하세요") highlighted with slightly longer beat
      const finalKorean = GREETINGS[GREETINGS.length - 1];
      tl.call(() => {
        if (wordRef.current) wordRef.current.textContent = finalKorean;
      });
      tl.to({}, { duration: 0.48 });

      // Curved curtain lifts away to reveal site
      tl.to(wordWrap, { opacity: 0, y: -22, duration: 0.28, ease: "power2.in" });
      tl.to(
        curtain,
        {
          yPercent: -100,
          duration: 0.72,
          ease: "power4.inOut",
        },
        "<0.05"
      );
      if (bottomDome) {
        tl.to(
          bottomDome,
          {
            height: 0,
            duration: 0.72,
            ease: "power4.inOut",
          },
          "<"
        );
      }
    },
    { scope: curtainRef }
  );

  // Dismiss transition curtain once App Router pathname updates
  useEffect(() => {
    if (!pendingHrefRef.current) return;
    const raf = window.requestAnimationFrame(() => {
      dismissCurtain();
    });
    return () => window.cancelAnimationFrame(raf);
  }, [pathname, dismissCurtain]);

  const navigateWithCurtain = useCallback(
    (href: string, label?: string) => {
      if (href.startsWith("http") || href.startsWith("mailto:")) {
        window.open(href, "_blank", "noopener,noreferrer");
        return;
      }

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const curtain = curtainRef.current;
      const topDome = topDomeRef.current;
      const bottomDome = bottomDomeRef.current;
      const wordWrap = wordWrapRef.current;
      const wordEl = wordRef.current;

      const [targetPath, hashPart] = href.split("#");
      const normalizedTarget = targetPath || "/";
      const isSamePageHash =
        href.startsWith("#") || (normalizedTarget === pathname && Boolean(hashPart));
      const hashId = href.startsWith("#") ? href.slice(1) : hashPart;

      if (isSamePageHash && hashId) {
        const scrollInstantOrSmooth = (behavior: ScrollBehavior) => {
          const targetEl = document.getElementById(hashId);
          if (!targetEl) return;
          const topOffset = targetEl.getBoundingClientRect().top + window.scrollY - 68;
          window.scrollTo({ top: Math.max(0, topOffset), behavior });
        };

        if (reduced || !curtain || !wordWrap || !wordEl || isTransitioningRef.current) {
          scrollInstantOrSmooth("smooth");
          return;
        }

        isTransitioningRef.current = true;
        const isMobile = window.innerWidth < 640;

        wordEl.textContent = label || (hashId === "work" ? "Work" : "About");
        gsap.set(curtain, { display: "flex", yPercent: 100, pointerEvents: "auto" });
        if (topDome) gsap.set(topDome, { height: isMobile ? 44 : 84 });
        if (bottomDome) gsap.set(bottomDome, { height: isMobile ? 44 : 84 });
        gsap.set(wordWrap, { opacity: 0, y: 20 });

        const tl = gsap.timeline();
        tl.to(curtain, {
          yPercent: 0,
          duration: 0.42,
          ease: "power4.inOut",
        });
        if (topDome) {
          tl.to(
            topDome,
            {
              height: 0,
              duration: 0.42,
              ease: "power4.inOut",
            },
            "<"
          );
        }
        tl.to(
          wordWrap,
          {
            opacity: 1,
            y: 0,
            duration: 0.24,
            ease: "power3.out",
          },
          "-=0.14"
        );
        tl.call(() => {
          scrollInstantOrSmooth("instant");
        });
        tl.to({}, { duration: 0.2 });
        tl.call(() => {
          dismissCurtain();
        });
        return;
      }

      if (normalizedTarget === pathname) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      if (reduced || !curtain || !wordWrap || !wordEl || isTransitioningRef.current) {
        router.push(href);
        return;
      }

      isTransitioningRef.current = true;
      pendingHrefRef.current = href;
      const isMobile = window.innerWidth < 640;

      wordEl.textContent = label || "Minsik Kim";
      gsap.set(curtain, { display: "flex", yPercent: 100, pointerEvents: "auto" });
      if (topDome) gsap.set(topDome, { height: isMobile ? 44 : 84 });
      if (bottomDome) gsap.set(bottomDome, { height: isMobile ? 44 : 84 });
      gsap.set(wordWrap, { opacity: 0, y: 20 });

      const tl = gsap.timeline({
        onComplete: () => {
          router.push(href);
          safetyTimerRef.current = window.setTimeout(() => {
            if (isTransitioningRef.current) {
              dismissCurtain();
            }
          }, 1400);
        },
      });

      tl.to(curtain, {
        yPercent: 0,
        duration: 0.42,
        ease: "power4.inOut",
      });
      if (topDome) {
        tl.to(
          topDome,
          {
            height: 0,
            duration: 0.42,
            ease: "power4.inOut",
          },
          "<"
        );
      }
      tl.to(
        wordWrap,
        {
          opacity: 1,
          y: 0,
          duration: 0.24,
          ease: "power3.out",
        },
        "-=0.14"
      );
    },
    [pathname, router, dismissCurtain]
  );

  return (
    <TransitionContext.Provider value={{ navigateWithCurtain }}>
      {children}

      {/* Shared Dennis-style Intro Preloader & Page Transition Curtain */}
      <div
        ref={curtainRef}
        aria-hidden="true"
        className="fixed inset-0 z-[90] flex items-center justify-center bg-[#141517] text-white select-none"
      >
        {/* Top curved dome visible when curtain sweeps up into viewport */}
        <div className="pointer-events-none absolute inset-x-0 top-0 -translate-y-[98%] overflow-hidden">
          <div
            ref={topDomeRef}
            className="relative -left-[25%] h-0 w-[150%] rounded-t-[50%] bg-[#141517]"
          />
        </div>

        {/* Centered Greeting or Target Page Label */}
        <div
          ref={wordWrapRef}
          className="flex items-center gap-3.5 px-6 text-center font-display text-3xl font-medium tracking-tight text-white sm:text-5xl"
        >
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-white" />
          <span ref={wordRef}>{GREETINGS[0]}</span>
        </div>

        {/* Bottom curved dome visible when curtain sweeps off top */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-[98%] overflow-hidden">
          <div
            ref={bottomDomeRef}
            className="relative -left-[25%] h-[84px] w-[150%] rounded-b-[50%] bg-[#141517]"
          />
        </div>
      </div>
    </TransitionContext.Provider>
  );
}

interface TransitionLinkProps extends LinkProps {
  children: React.ReactNode;
  className?: string;
  transitionLabel?: string;
  onMouseEnter?: React.MouseEventHandler<HTMLAnchorElement>;
  onMouseLeave?: React.MouseEventHandler<HTMLAnchorElement>;
  onFocus?: React.FocusEventHandler<HTMLAnchorElement>;
  onBlur?: React.FocusEventHandler<HTMLAnchorElement>;
  "aria-label"?: string;
  "data-active"?: boolean;
}

export function TransitionLink({
  href,
  children,
  className,
  transitionLabel,
  onClick,
  ...rest
}: TransitionLinkProps) {
  const { navigateWithCurtain } = usePageTransition();
  const hrefString = typeof href === "string" ? href : href.pathname || "/";

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    ) {
      return;
    }
    e.preventDefault();
    navigateWithCurtain(hrefString, transitionLabel);
  };

  return (
    <Link href={href} onClick={handleClick} className={className} {...rest}>
      {children}
    </Link>
  );
}
