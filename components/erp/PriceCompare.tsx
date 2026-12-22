import styles from "./PriceCompare.module.css";
import shared from "./shared.module.css";

/* 타사 요금은 2026-11-09 기준 수발주 프로그램 3곳의 월 이용료(부가세 별도).
   막대 길이는 가장 비싼 A사(110,000원)를 1로 둔 비율이다. */
const HIGHEST = 110000;

const OTHERS = [
  { name: "A사", price: 110000, label: "110,000원" },
  { name: "B사", price: 100000, label: "100,000원~" },
  { name: "C사", price: 80000, label: "80,000원" },
];

const OURS = 39000;

const bar = (price: number) => ({ width: `calc(var(--bar) * ${(price / HIGHEST).toFixed(4)})` });

export default function PriceCompare() {
  return (
    <section id="pricing" className={`${shared.section} ${styles.section}`}>
      <div className={`${shared.inner} ${shared.pad} ${styles.inner}`}>
        <div className={styles.head}>
          <h2 className={styles.title}>
            타사는 기본 ERP만,
            <br />
            우리는 AI 주문까지
          </h2>
          <p className={styles.sub}>
            월 이용료는 세 곳 어디와 비교해도
            <br />
            절반이 안 돼요.
          </p>
        </div>

        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">수발주 프로그램</th>
              <th scope="col">월 이용료 (부가세 별도)</th>
            </tr>
          </thead>
          <tbody>
            {OTHERS.map((row) => (
              <tr key={row.name}>
                <th scope="row">
                  <span className={styles.name}>{row.name}</span>
                  <span className={styles.kind}>기본 ERP</span>
                </th>
                <td>
                  <div className={styles.cell}>
                    <span className={styles.bar} style={bar(row.price)} aria-hidden="true" />
                    <span className={styles.price}>{row.label}</span>
                  </div>
                </td>
              </tr>
            ))}
            <tr className={styles.ours}>
              <th scope="row">
                <span className={styles.name}>밴더업</span>
                <span className={styles.kind}>기본 ERP + AI 주문</span>
              </th>
              <td>
                <div className={styles.cell}>
                  <span className={styles.bar} style={bar(OURS)} aria-hidden="true" />
                  <span className={styles.price}>39,000원</span>
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        <p className={styles.note}>
          타사 요금은 2026년 11월 9일 기준 수발주 프로그램 3곳의 월 이용료이고, 계정·가맹점 수에 따라
          달라질 수 있어요. 밴더업도 사용량에 따라 추가 비용이 있을 수 있어요.
        </p>
      </div>
    </section>
  );
}
