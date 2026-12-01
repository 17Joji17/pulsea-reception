import { useEffect, useState } from "react";
import { getToday } from "../utils/date";

export function useDateRefresh() {
  const [, setToday] = useState(getToday);

  useEffect(() => {
    function refreshDate() {
      setToday(getToday());
    }

    const intervalId = window.setInterval(refreshDate, 1000);

    window.addEventListener("focus", refreshDate);
    document.addEventListener("visibilitychange", refreshDate);

    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener("focus", refreshDate);
      document.removeEventListener("visibilitychange", refreshDate);
    };
  }, []);
}
