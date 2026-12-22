"use client";

import { useState } from "react";
import styles from "./Inquiry.module.css";
import shared from "./shared.module.css";
import { INQUIRY_PHONE } from "@/lib/operatorInfo";
import { submitInquiry } from "@/lib/submitInquiry";

type Fields = { company: string; name: string; phone: string; message: string };
type Errors = Partial<Record<keyof Fields | "agree", string>>;

const EMPTY: Fields = { company: "", name: "", phone: "", message: "" };

/** 도입 문의. 기존 접수 창구(구글 시트 + 알림 메일)로 그대로 보낸다. */
export default function Inquiry() {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  /** 스팸 봇 함정. 사람 눈에는 안 보이므로 값이 차 있으면 봇이다. */
  const [honeypot, setHoneypot] = useState("");

  const set =
    (key: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFields((prev) => ({ ...prev, [key]: e.target.value }));
      setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
    };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;

    const form = e.currentTarget;
    const next: Errors = {};
    if (!fields.company.trim()) next.company = "업체명을 입력해 주세요.";
    if (!fields.name.trim()) next.name = "담당자명을 입력해 주세요.";
    if (!/^[0-9-]{9,}$/.test(fields.phone.trim())) next.phone = "연락 가능한 번호를 입력해 주세요.";
    if (!agree) next.agree = "개인정보 수집·이용에 동의해 주세요.";

    setErrors(next);
    const [first] = Object.keys(next);
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    const ok = await submitInquiry({
      type: "inquiry",
      company: fields.company.trim(),
      name: fields.name.trim(),
      phone: fields.phone.trim(),
      message: fields.message.trim(),
      website: honeypot,
    });
    /* 실패를 접수 완료로 보여주면 오지 않을 연락을 기다리게 된다 */
    setStatus(ok ? "sent" : "failed");
  };

  const phoneLink = <a href={`tel:${INQUIRY_PHONE.tel}`}>{INQUIRY_PHONE.label}</a>;

  const errorProps = (key: keyof Errors) => ({
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `apply-${key}-error` : undefined,
  });

  const errorText = (key: keyof Errors) =>
    errors[key] && (
      <span className={styles.error} id={`apply-${key}-error`}>
        {errors[key]}
      </span>
    );

  return (
    <section id="apply" className={`${shared.section} ${styles.section}`}>
      <div className={`${shared.inner} ${shared.pad} ${styles.inner}`}>
        <div className={styles.head}>
          <h2 className={styles.title}>
            기존 거래처와,
            <br />더 편하게 거래하세요
          </h2>
          <p className={styles.sub}>
            AI 주문까지 월 39,000원.
            <br />
            연락처를 남겨 주시면 도입 상담을 도와드려요.
          </p>
        </div>

        <div className={styles.card}>
          {status === "sent" ? (
            <div className={styles.thanks} role="status">
              <h3>문의를 받았어요</h3>
              <p>
                영업일 기준 1일 안에 담당자가 연락드려요. 급하시거나 연락이 없으면 {phoneLink}로 전화해
                주세요.
              </p>
            </div>
          ) : (
            <form className={styles.form} aria-label="도입 문의" onSubmit={submit} noValidate>
              <input
                className={styles.honeypot}
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />

              <h3 className={styles.formTitle}>도입 문의</h3>

              <label className={styles.field}>
                업체명
                <input
                  type="text"
                  name="company"
                  autoComplete="organization"
                  required
                  value={fields.company}
                  onChange={set("company")}
                  {...errorProps("company")}
                />
                {errorText("company")}
              </label>

              <div className={styles.pair}>
                <label className={styles.field}>
                  담당자명
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    required
                    value={fields.name}
                    onChange={set("name")}
                    {...errorProps("name")}
                  />
                  {errorText("name")}
                </label>
                <label className={styles.field}>
                  연락처
                  <input
                    type="tel"
                    name="phone"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="010-1234-5678"
                    required
                    value={fields.phone}
                    onChange={set("phone")}
                    {...errorProps("phone")}
                  />
                  {errorText("phone")}
                </label>
              </div>

              <label className={styles.field}>
                <span>
                  문의 내용 <span className={styles.optional}>(선택)</span>
                </span>
                <textarea
                  name="message"
                  rows={3}
                  placeholder="취급 품목이나 궁금한 점을 적어 주세요"
                  value={fields.message}
                  onChange={set("message")}
                />
              </label>

              <div className={styles.consent}>
                <label className={styles.agree}>
                  <input
                    type="checkbox"
                    name="agree"
                    required
                    checked={agree}
                    onChange={(e) => {
                      setAgree(e.target.checked);
                      setErrors((prev) => ({ ...prev, agree: undefined }));
                    }}
                    {...errorProps("agree")}
                  />
                  개인정보 수집·이용 동의 (필수)
                </label>
                {errorText("agree")}
                <details className={styles.details}>
                  <summary>내용 보기</summary>
                  <p>
                    수집 항목: 업체명, 담당자명, 연락처, 문의 내용(선택)
                    <br />
                    이용 목적: ERP 도입 상담 및 안내 연락
                    <br />
                    보유 기간: 도입 상담 종료 시까지
                    <br />
                    동의를 거부할 수 있으며, 거부하면 온라인 문의를 접수할 수 없어요.
                  </p>
                </details>
              </div>

              {status === "failed" && (
                <p className={styles.failed} role="alert">
                  문의를 보내지 못했어요. 잠시 후 다시 시도하시거나 {phoneLink}로 전화해 주세요.
                </p>
              )}

              <button className={styles.submit} type="submit" disabled={status === "sending"}>
                {status === "sending" ? "보내는 중..." : "도입 문의하기"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
