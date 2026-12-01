import { useRef, useState } from "react";
import { clients as initialClients, plans } from "./data";
import { registerVisit, sellMembership } from "./utils/membership";
import { isClientArray } from "./utils/clientValidation";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { useDateRefresh } from "./hooks/useDateRefresh";
import ClientList from "./components/ClientList/ClientList";
import ClientCard from "./components/ClientCard/ClientCard";
import styles from "./App.module.css";

const STORAGE_KEY = "pulsea-reception-clients-v1";

export default function App() {
  useDateRefresh();

  const [clients, setClients] = useLocalStorage(STORAGE_KEY, initialClients, isClientArray);

  const [selectedClientId, setSelectedClientId] = useState<number | null>(clients[0]?.id ?? null);

  const detailsRef = useRef<HTMLDivElement>(null);

  const selectedClient = clients.find((client) => client.id === selectedClientId);

  function handleSelectClient(clientId: number) {
    setSelectedClientId(clientId);

    if (window.matchMedia("(max-width: 700px)").matches) {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      detailsRef.current?.scrollIntoView({
        behavior: reduceMotion ? "instant" : "smooth",
        block: "start",
      });
    }
  }

  function handleRegisterVisit(clientId: number): boolean {
    const client = clients.find((item) => item.id === clientId);

    if (!client) {
      return false;
    }

    const updatedClient = registerVisit(client);

    if (updatedClient === client) {
      return false;
    }

    setClients((previousClients) =>
      previousClients.map((item) => (item.id === clientId ? updatedClient : item)),
    );

    return true;
  }

  function handleSellMembership(clientId: number, planId: number): boolean {
    const client = clients.find((item) => item.id === clientId);
    const plan = plans.find((item) => item.id === planId);

    if (!client || !plan) {
      return false;
    }

    const updatedClient = sellMembership(client, plan);

    if (updatedClient === client) {
      return false;
    }

    setClients((previousClients) =>
      previousClients.map((item) => (item.id === clientId ? updatedClient : item)),
    );

    return true;
  }

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.brand}>
            <span className={styles.logo}>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M2 12h5l3-8 4 16 3-8h5" />
              </svg>
            </span>

            <span>pulsea</span>
          </div>

          <span className={styles.headerLabel}>Ресепшен</span>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.pageHeading}>
          <h1>Абонементы и посещения</h1>
          <p>Управление клиентами фитнес-клуба</p>
        </div>

        <div className={styles.layout}>
          <ClientList
            clients={clients}
            selectedClientId={selectedClientId}
            onSelectClient={handleSelectClient}
          />

          <div ref={detailsRef} className={styles.detailsContainer}>
            {selectedClient ? (
              <ClientCard
                key={selectedClient.id}
                client={selectedClient}
                onRegisterVisit={handleRegisterVisit}
                onSellMembership={handleSellMembership}
              />
            ) : (
              <section className={styles.details}>
                <div className={styles.placeholder}>
                  <h2>Выберите клиента</h2>

                  <p>Информация об абонементе и посещениях появится здесь</p>
                </div>
              </section>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
