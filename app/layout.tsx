import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "밴더업 ERP | 카톡·문자 주문까지 정리하는 식자재 ERP, 월 39,000원",
  description:
    "거래처는 지금처럼 카톡·문자로 주문하고, 받은 내용을 붙여넣으면 AI가 상품·단가·수량을 맞춰 ERP 주문서로 만들어요. AI 주문까지 월 39,000원(부가세 별도).",
  openGraph: {
    title: "카톡·문자 주문까지 정리하는 식자재 ERP, 월 39,000원",
    description:
      "거래처는 그대로, 문자 주문은 AI가 ERP로. 밴더업 ERP.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

/**
 * §8.1 `.js-anim` 루트 클래스 방식.
 * 기본 CSS는 최종 상태이고, 이 클래스가 붙었을 때만 진입 초기 상태가 적용된다.
 * <head>에서 동기 실행해 "보였다가 숨는" 깜빡임을 막는다.
 * JS가 실패하면 클래스가 붙지 않고, 모든 콘텐츠는 그대로 보인다.
 */
const JS_ANIM_BOOTSTRAP = `document.documentElement.classList.add('js-anim');`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
        <script dangerouslySetInnerHTML={{ __html: JS_ANIM_BOOTSTRAP }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
