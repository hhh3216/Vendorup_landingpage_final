import styles from "./Dashboard.module.css";
import shared from "./shared.module.css";

export default function Dashboard() {
  return (
    <section>
      <div className={`${shared.inner} ${shared.pad} ${styles.inner}`}>
        <h2 className={styles.title}>
          주문·매출·배송은
          <br />
          한 화면에서
        </h2>
        <div>
          <div className={styles.frame}>
            <picture>
              <source
                media="(max-width: 600px)"
                srcSet="/erp/erp-dashboard-mobile.webp"
                width={1452}
                height={828}
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className={shared.shot}
                src="/erp/erp-dashboard.webp"
                width={2880}
                height={1800}
                loading="lazy"
                alt="밴더업 ERP 대시보드. 오늘 주문과 매출, 배송 건수, 거래처별 주문현황, 월 매출 그래프가 한 화면에 있어요."
              />
            </picture>
          </div>
          <p className={styles.note}>화면 속 매장과 숫자는 예시예요.</p>
        </div>
      </div>
    </section>
  );
}
