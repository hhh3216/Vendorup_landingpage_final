"use client";

import styles from "./Header.module.css";
import { jumpTo } from "./jumpTo";

const NAV = [
  { label: "가격", id: "pricing" },
  { label: "AI 주문", id: "ai-order" },
];

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a className={styles.brand} href="#top" onClick={jumpTo("top")}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/erp/logo.png" alt="밴더업 Vendor-UP" width={771} height={120} />
        </a>
        <nav className={styles.nav} aria-label="페이지 메뉴">
          {NAV.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={jumpTo(item.id)}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
