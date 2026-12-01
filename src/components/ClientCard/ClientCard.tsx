import { useState } from "react";
import type { Client } from "../../types";
import { plans } from "../../data";
import { isMembershipActive } from "../../utils/membership";
import MembershipCard from "../MembershipCard/MembershipCard";
import MembershipSale from "../MembershipSale/MembershipSale";
import VisitHistory from "../VisitHistory/VisitHistory";
import styles from "./ClientCard.module.css";

interface ClientCardProps {
  client: Client;
  onRegisterVisit: (clientId: number) => void;
  onSellMembership: (
    clientId: number,
    planId: number,
  ) => void;
}

export default function ClientCard({
  client,
  onRegisterVisit,
  onSellMembership,
}: ClientCardProps) {
  const [message, setMessage] = useState("");

  const initials = client.name
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("");

  const isActive = isMembershipActive(client.membership);

  function handleVisit() {
    if (!isActive) {
      return;
    }

    onRegisterVisit(client.id);
    setMessage("Посещение успешно зарегистрировано");
  }

  function handleSale(planId: number) {
    const plan = plans.find((item) => item.id === planId);

    if (isActive || !plan) {
      return;
    }

    onSellMembership(client.id, planId);
    setMessage(`Абонемент «${plan.title}» успешно продан`);
  }

  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <div className={styles.avatar}>
          {initials}
        </div>

        <div className={styles.info}>
          <h2>{client.name}</h2>

          <p>{client.phone}</p>
        </div>
      </div>

      <MembershipCard
        membership={client.membership}
      />

      <div className={styles.actions}>
        <button
          type="button"
          className={styles.visitButton}
          disabled={!isActive}
          aria-describedby={
            !isActive ? "visit-hint" : undefined
          }
          onClick={handleVisit}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>

          Отметить посещение
        </button>

        {!isActive && (
          <p
            id="visit-hint"
            className={styles.hint}
          >
            Нет активного абонемента
          </p>
        )}

        <div role="status" aria-live="polite">
          {message && (
            <div className={styles.notification}>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="m8 12 3 3 5-6" />
              </svg>

              <span>{message}</span>

              <button
                type="button"
                className={styles.dismiss}
                aria-label="Закрыть уведомление"
                onClick={() => setMessage("")}
              >
                ×
              </button>
            </div>
          )}
        </div>
      </div>

      {!isActive && (
        <MembershipSale
          key={client.id}
          onSellMembership={handleSale}
        />
      )}

      <VisitHistory visits={client.visits} />
    </section>
  );
}