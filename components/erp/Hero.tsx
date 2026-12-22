"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Hero.module.css";
import { jumpTo } from "./jumpTo";
import { usePrefersReducedMotion } from "@/lib/reveal";

/* 실사용 영상.
   가로 영상은 폰에서 글씨가 안 읽혀서, 같은 영상을 세로로 다시 자른 파일을 따로 쓴다. */
const VIDEO = {
  pc: { src: "/erp/demo-pc.mp4", poster: "/erp/demo-pc-poster.webp" },
  mobile: { src: "/erp/demo-mobile.mp4", poster: "/erp/demo-mobile-poster.webp" },
} as const;

/** Hero.module.css의 모바일 분기와 같은 값이어야 한다 */
const MOBILE = "(max-width: 600px)";

const VIDEO_LABEL =
  "실사용 영상. 거래처가 보낸 문자를 복사해 밴더업 AI 주문 화면에 붙여넣고 분석을 누르면, " +
  "AI가 5개 품목을 상품과 수량으로 맞춰 738,500원 주문서를 만들어요. 확인하고 주문 확정만 누르면 끝나요.";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  /* 서버에서는 화면 폭을 알 수 없으므로, 처음에는 정지 화면만 내보내고
     브라우저에서 폭을 확인한 뒤 맞는 영상 하나만 받는다. */
  const [size, setSize] = useState<keyof typeof VIDEO | null>(null);
  const [visible, setVisible] = useState(true);
  const [playing, setPlaying] = useState(false);
  /** 방문자가 직접 누른 값. 누르기 전(null)에는 자동재생 규칙을 따른다. */
  const [choice, setChoice] = useState<"play" | "pause" | null>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const mq = window.matchMedia(MOBILE);
    const sync = () => setSize(mq.matches ? "mobile" : "pc");
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  /* 화면 밖으로 나가면 멈추고, 돌아오면 이어서 재생한다 */
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.01,
    });
    io.observe(video);
    return () => io.disconnect();
  }, [size]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const wants = choice ? choice === "play" : !reduced;
    if (visible && wants) {
      video.muted = true; // 소리가 있으면 브라우저가 자동재생을 막는다
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [size, visible, choice, reduced]);

  return (
    <section id="top">
      <div className={styles.inner}>
        <div className={styles.head}>
          <h1 className={styles.title}>
            <span>카톡·문자 주문까지 정리하는</span>
            <span>
              식자재 ERP, <em>월 39,000원</em>
            </span>
          </h1>
          <a className={styles.cta} href="#apply" onClick={jumpTo("apply")}>
            도입 문의하기
          </a>
        </div>

        <figure className={styles.figure}>
          <div className={styles.frame}>
            <picture>
              <source media={MOBILE} srcSet={VIDEO.mobile.poster} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={VIDEO.pc.poster} alt="" />
            </picture>
            {size && (
              <video
                key={size}
                ref={videoRef}
                src={VIDEO[size].src}
                poster={VIDEO[size].poster}
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={VIDEO_LABEL}
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
              />
            )}
          </div>
          <figcaption className={styles.caption}>
            <span>월 39,000원은 부가세 별도이고, 사용량에 따라 추가 비용이 있을 수 있어요.</span>
            <button
              type="button"
              className={styles.toggle}
              onClick={() => setChoice(playing ? "pause" : "play")}
            >
              {playing ? "일시정지" : "재생"}
            </button>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
