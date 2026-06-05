'use client';
import { useEffect, useMemo, useState } from 'react';

export function useCrudStore(storageKey, initialData) {
  const key = `mundo3d:${storageKey}`;
  const [data, setData] = useState(initialData || []);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(key);
      if (saved) {
        setData(JSON.parse(saved));
      } else {
        localStorage.setItem(key, JSON.stringify(initialData || []));
      }
    } catch (e) {
      console.error('Erro ao carregar storage', e);
    } finally {
      setReady(true);
    }
  }, [key]);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(key, JSON.stringify(data));
  }, [data, key, ready]);

  const nextId = useMemo(() => {
    return data.length ? Math.max(...data.map((item) => Number(item.id) || 0)) + 1 : 1;
  }, [data]);

  function addItem(item) {
    setData((prev) => [...prev, { id: nextId, ...item }]);
  }

  function updateItem(id, updates) {
    setData((prev) => prev.map((item) => item.id === id ? { ...item, ...updates } : item));
  }

  function deleteItem(id) {
    setData((prev) => prev.filter((item) => item.id !== id));
  }

  function resetData() {
    setData(initialData || []);
    localStorage.setItem(key, JSON.stringify(initialData || []));
  }

  return { data, setData, addItem, updateItem, deleteItem, resetData };
}
