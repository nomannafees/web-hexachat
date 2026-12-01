import { useCallback, useEffect, useRef, useState } from "react";
import api from "../../../lib/api";

export default function useSharedItems({ kind, conversationId }) {
  const [items, setItems] = useState([]);
  const [cursor, setCursor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const requestId = useRef(0);

  const load = useCallback(
    async (before) => {
      const id = ++requestId.current;
      setLoading(true);
      setError("");

      try {
        const { data } = await api.get("/messages/shared-items", {
          params: { kind, conversationId: conversationId || undefined, before: before || undefined },
        });
        if (id !== requestId.current) return;
        setItems((prev) => (before ? [...prev, ...data.items] : data.items));
        setCursor(data.nextCursor);
      } catch (err) {
        if (id === requestId.current) setError(err.response?.data?.message || "Couldn't load items.");
      } finally {
        if (id === requestId.current) setLoading(false);
      }
    },
    [kind, conversationId]
  );

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load(null);
  }, [load]);

  return {
    items,
    loading,
    error,
    hasMore: Boolean(cursor),
    loadMore: () => cursor && !loading && load(cursor),
  };
}