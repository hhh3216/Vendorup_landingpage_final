import type { MouseEvent } from "react";
import { smoothScrollTo } from "@/lib/reveal";

/* 위에 고정된 띠(TopBar) 높이. 이만큼 덜 내려가야 제목이 띠에 가리지 않는다. */
const BAR_HEIGHT = 52;

/**
 * `<a href="#아이디">`를 눌렀을 때 부드럽게 내려간다.
 * 스크립트가 없어도 일반 링크로 이동하도록 href는 그대로 둔다.
 */
export function jumpTo(id: string) {
  return (e: MouseEvent<HTMLAnchorElement>) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    smoothScrollTo(el.getBoundingClientRect().top + window.scrollY - BAR_HEIGHT);
  };
}
