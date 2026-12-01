import { useState } from "react";
import { plans } from "../../data";
import { formatDate, getEndDate } from "../../utils/date";
import styles from "./MembershipSale.module.css";

interface MembershipSaleProps {
  onSellMembership: (planId: number) => void;
}

const priceFormatter = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  maximumFractionDigits: 0,
});

export default function MembershipSale({
  onSellMembership,
}: MembershipSaleProps) {
  const [selectedPlanId, setSelectedPlanId] =
    useState<number | null>(null);

  const selectedPlan = plans.find(
    (plan) => plan.id === selectedPlanId,
  );

  return (
    <section className={styles.section}>
      <div className={styles.heading}>
        <h3>Продажа абонемента</h3>

        <p>Выберите подходящий тариф для клиента</p>
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();

          if (selectedPlan) {
            onSellMembership(selectedPlan.id);
          }
        }}
      >
        <fieldset className={styles.plans}>
          <legend className={styles.legend}>
            Доступные тарифы
          </legend>

          {plans.map((plan) => (
            <label
              key={plan.id}
              className={`${styles.plan} ${
                selectedPlanId === plan.id
                  ? styles.selected
                  : ""
              }`}
            >
              <input
                type="radio"
                name="membership-plan"
                value={plan.id}
                checked={selectedPlanId === plan.id}
                onChange={() => setSelectedPlanId(plan.id)}
              />

              <span className={styles.planInfo}>
                <span className={styles.planTitle}>
                  {plan.title}
                </span>

                <span className={styles.planDetails}>
                  {plan.visits === null
                    ? "Без ограничений"
                    : `${plan.visits} ${
                        plan.visits === 1
                          ? "занятие"
                          : "занятий"
                      }`}
                  {" · "}
                  {plan.days} дней
                </span>
              </span>

              <span className={styles.price}>
                {priceFormatter.format(plan.price)}
              </span>
            </label>
          ))}
        </fieldset>

        {selectedPlan && (
          <div className={styles.summary}>
            <div className={styles.summaryRow}>
              <span>Действует до</span>

              <strong>
                {formatDate(
                  getEndDate(selectedPlan.days),
                )}
              </strong>
            </div>

            <div className={styles.summaryRow}>
              <span>Стоимость</span>

              <strong className={styles.total}>
                {priceFormatter.format(
                  selectedPlan.price,
                )}
              </strong>
            </div>
          </div>
        )}

        <button
          type="submit"
          className={styles.sellButton}
          disabled={!selectedPlan}
        >
          Продать
        </button>
      </form>
    </section>
  );
}