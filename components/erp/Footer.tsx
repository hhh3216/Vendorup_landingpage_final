import styles from "./Footer.module.css";
import { INQUIRY_PHONE, OPERATOR } from "@/lib/operatorInfo";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/erp/logo-white.png" alt="밴더업 Vendor-UP" loading="lazy" />
        <p>
          {OPERATOR.companyName} · 대표이사 {OPERATOR.ceo} · 사업자등록번호{" "}
          <span className={styles.nowrap}>{OPERATOR.bizNo}</span> · 통신판매업 신고번호{" "}
          {OPERATOR.mailOrderNo}
          <br />
          {OPERATOR.address} · <a href={`mailto:${OPERATOR.email}`}>{OPERATOR.email}</a> ·{" "}
          <a href={`tel:${INQUIRY_PHONE.tel}`}>{INQUIRY_PHONE.label}</a>
        </p>
        <p>© 2026 KYTON</p>
      </div>
    </footer>
  );
}
