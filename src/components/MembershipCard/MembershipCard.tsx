import type { Membership } from "../../types";
import { plans } from "../../data";
import { formatDate } from "../../utils/date";
import {
  getMembershipStatus,
  membershipStatusLabels,
} from "../../utils/membership";
import styles from "./MembershipCard.module.css";

interface MembershipCardProps {
  membership: Membership | null;
}

export default function MembershipCard({
  membership,
}: MembershipCardProps) {
  const status = getMembershipStatus(membership);

  const plan = plans.find(
    (item) => item.id === membership?.planId,
  );

  const visitsLeft = membership?.visitsLeft;

  const progress =
    plan?.visits && typeof visitsLeft === "number"
      ? Math.min(
          100,
          Math.max(0, (visitsLeft / plan.visits) * 100),
        )
      : 0;

  return (
    <section className={styles.card}>
      <div className={styles.heading}>
        <div>
          <p className={styles.label}>
            Текущий абонемент
          </p>

          <h3 className={styles.plan}>
            {plan?.title ?? "Абонемент отсутствует"}
          </h3>
        </div>

        <span
          className={`${styles.badge} ${styles[status]}`}
        >
          {membershipStatusLabels[status]}
        </span>
      </div>

      {membership ? (
        <>
          <div className={styles.details}>
            <div className={styles.detail}>
              <span className={styles.label}>
                Действует до
              </span>

              <span className={styles.value}>
                {formatDate(membership.endDate)}
              </span>
            </div>

            <div className={styles.detail}>
              <span className={styles.label}>
                Осталось занятий
              </span>

              <span className={styles.value}>
                {membership.visitsLeft === null
                  ? "Безлимит"
                  : `${membership.visitsLeft} из ${
                      plan?.visits ?? "—"
                    }`}
              </span>
            </div>
          </div>

          {membership.visitsLeft !== null && (
            <div
              className={styles.progress}
              role="progressbar"
              aria-label="Остаток занятий"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuetext={`${membership.visitsLeft} занятий`}
            >
              <div
                className={`${styles.progressFill} ${styles[status]}`}
                style={{ width: `${progress}%` }}
              />
            </div>
          )}
        </>
      ) : (
        <p className={styles.empty}>
          У клиента пока нет абонемента.
        </p>
      )}
    </section>
  );
}