import { formatDate } from "../../utils/date";
import styles from "./VisitHistory.module.css";

interface VisitHistoryProps {
  visits: string[];
}

export default function VisitHistory({
  visits,
}: VisitHistoryProps) {
  const sortedVisits = [...visits].sort(
    (a, b) => b.localeCompare(a),
  );

  return (
    <section className={styles.section}>
      <div className={styles.heading}>
        <h3>История посещений</h3>

        <span className={styles.count}>
          Всего: {visits.length}
        </span>
      </div>

      {sortedVisits.length > 0 ? (
        <ul className={styles.list}>
          {sortedVisits.map((date, index) => (
            <li
              key={`${date}-${index}`}
              className={styles.item}
            >
              <span className={styles.icon}>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m5 12 4 4L19 6" />
                </svg>
              </span>

              <time
                className={styles.date}
                dateTime={date}
              >
                {formatDate(date)}
              </time>

              <span className={styles.label}>
                Посещение
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <div className={styles.empty}>
          <p>Посещений пока нет</p>

          <span>
            Здесь будут отображаться посещения клиента
          </span>
        </div>
      )}
    </section>
  );
}