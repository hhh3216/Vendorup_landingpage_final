import styles from "./AiOrder.module.css";
import shared from "./shared.module.css";

export default function AiOrder() {
  return (
    <section id="ai-order" className={`${shared.section} ${styles.section}`}>
      <div className={`${shared.inner} ${shared.pad} ${styles.inner}`}>
        <div className={styles.head}>
          <h2 className={styles.title}>
            거래처는 그대로,
            <br />
            문자 주문은 AI가 ERP로
          </h2>
          <p className={styles.sub}>문자를 붙여넣으면 AI가 상품·단가·수량을 맞춰 주문서로 만들어요.</p>
        </div>

        {/* PC: 노트북 앞에 폰 / 모바일: 폰 위에 주문표가 겹친다 */}
        <div className={styles.devices}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className={styles.phone}
            src="/erp/sms-order.webp"
            width={848}
            height={1744}
            loading="lazy"
            alt="A매장이 문자로 보낸 주문. 감자 20키로 3박스, 양파 15키로 2망, 당근 10kg 2박스 등 10개 품목이 적혀 있어요."
          />
          <div className={styles.laptop}>
            <div className={styles.screen}>
              <picture>
                <source
                  media="(max-width: 600px)"
                  srcSet="/erp/erp-order-mobile.webp"
                  width={1280}
                  height={1338}
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className={shared.shot}
                  src="/erp/erp-order.webp"
                  width={2880}
                  height={1848}
                  loading="lazy"
                  alt="밴더업 ERP 주문 화면. 문자에 적힌 10개 품목이 상품, 단가, 수량, 금액으로 정리돼 있고 합계는 383,200원이에요."
                />
              </picture>
            </div>
            <div className={styles.base} />
          </div>
        </div>
      </div>
    </section>
  );
}
