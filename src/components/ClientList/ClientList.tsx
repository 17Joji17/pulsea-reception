import { useState } from "react";
import type { Client } from "../../types";
import {
  getMembershipStatus,
  membershipStatusLabels,
} from "../../utils/membership";
import styles from "./ClientList.module.css";

interface ClientListProps {
  clients: Client[];
  selectedClientId: number | null;
  onSelectClient: (id: number) => void;
}

export default function ClientList({
  clients,
  selectedClientId,
  onSelectClient,
}: ClientListProps) {
  const [search, setSearch] = useState("");

  const query = search.trim().toLowerCase();
  const phoneQuery = query.replace(/\D/g, "");

  const filteredClients = clients.filter((client) => {
    const matchesName = client.name
      .toLowerCase()
      .includes(query);

    const matchesPhone =
      /^[\d+\s()-]+$/.test(query) &&
      phoneQuery.length > 0 &&
      client.phone.replace(/\D/g, "").includes(phoneQuery);

    return matchesName || matchesPhone;
  });

  return (
    <section className={styles.panel}>
      <div className={styles.heading}>
        <h2>Клиенты</h2>

        <span className={styles.count}>
          {filteredClients.length} из {clients.length}
        </span>
      </div>

      <div className={styles.search}>
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m16 16 4 4" />
        </svg>

        <input
          type="search"
          placeholder="Имя или телефон"
          aria-label="Поиск клиентов"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <ul className={styles.list}>
        {filteredClients.map((client) => {
          const status = getMembershipStatus(
            client.membership,
          );

          const initials = client.name
            .split(" ")
            .map((word) => word[0])
            .slice(0, 2)
            .join("");

          const isSelected =
            selectedClientId === client.id;

          return (
            <li key={client.id}>
              <button
                type="button"
                className={`${styles.client} ${
                  isSelected ? styles.selected : ""
                }`}
                aria-pressed={isSelected}
                onClick={() => onSelectClient(client.id)}
              >
                <span className={styles.avatar}>
                  {initials}
                </span>

                <span className={styles.info}>
                  <span className={styles.name}>
                    {client.name}
                  </span>

                  <span className={styles.phone}>
                    {client.phone}
                  </span>
                </span>

                <span
                  className={`${styles.status} ${styles[status]}`}
                  title={membershipStatusLabels[status]}
                  aria-label={membershipStatusLabels[status]}
                />
              </button>
            </li>
          );
        })}
      </ul>

      {filteredClients.length === 0 && (
        <div className={styles.empty}>
          <p>Клиенты не найдены</p>
          <span>Попробуйте изменить поисковый запрос</span>
        </div>
      )}
    </section>
  );
}