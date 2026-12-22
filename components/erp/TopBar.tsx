"use client";

import styles from "./TopBar.module.css";
import { jumpTo } from "./jumpTo";

/** 스크롤해도 맨 위에 남는 바로가기 띠 */
export default function TopBar() {
  return (
    <div className={styles.bar} role="region" aria-label="도입 문의 바로가기">
      <div className={styles.inner}>
        <span className={styles.text}>
          <span className={styles.extra}>AI 주문까지 </span>월 39,000원
        </span>
        <a className={styles.cta} href="#apply" onClick={jumpTo("apply")}>
          도입 문의 신청 바로가기
        </a>
      </div>
    </div>
  );
}
