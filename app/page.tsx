import TopBar from "@/components/erp/TopBar";
import Header from "@/components/erp/Header";
import Hero from "@/components/erp/Hero";
import PriceCompare from "@/components/erp/PriceCompare";
import AiOrder from "@/components/erp/AiOrder";
import Dashboard from "@/components/erp/Dashboard";
import Inquiry from "@/components/erp/Inquiry";
import Footer from "@/components/erp/Footer";
import shared from "@/components/erp/shared.module.css";

/* ERP 랜딩. 강조하는 것은 가격과 AI 주문 두 가지다.
   작업 범위와 규칙은 랜딩_작업규칙.md 참고. */
export default function Page() {
  return (
    <div className={shared.page}>
      {/* 스크롤해도 맨 위에 남는다 */}
      <TopBar />
      <Header />

      <main>
        <Hero />
        <PriceCompare />
        <AiOrder />
        <Dashboard />
        <Inquiry />
      </main>

      <Footer />
    </div>
  );
}
