import { useCallback, useEffect, useState } from "react";

const PAGE_LIMIT = 10;

export function useNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState("All");
  const [totalPages, setTotalPages] = useState(1);

  const loadNotifications = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // Backend API (your working endpoint)
      const res = await fetch("http://localhost:5000/notifications");

      if (!res.ok) {
        throw new Error("Failed to fetch notifications");
      }

      const data = await res.json();

      console.log("API DATA:", data);

      // Since backend returns ARRAY directly
      const list = Array.isArray(data) ? data : data.notifications || [];

      // Optional: filter logic (if needed later)
      let filtered = list;
      if (filter !== "All") {
        filtered = list.filter((n) => n.type === filter);
      }

      // Pagination logic
      const start = (page - 1) * PAGE_LIMIT;
      const end = start + PAGE_LIMIT;

      const paginated = filtered.slice(start, end);

      setNotifications(paginated);
      setTotalPages(Math.max(1, Math.ceil(filtered.length / PAGE_LIMIT)));
    } catch (err) {
      console.error(err);
      setError(err.message || "Unable to load notifications");
      setNotifications([]);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  }, [page, filter]);

  useEffect(() => {
    loadNotifications();
  }, [loadNotifications]);

  const updateFilter = (newFilter) => {
    setPage(1);
    setFilter(newFilter);
  };

  return {
    notifications,
    loading,
    error,
    page,
    filter,
    totalPages,
    setPage,
    setFilter: updateFilter,
    refetch: loadNotifications,
  };
}