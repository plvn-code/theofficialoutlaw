"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

/**
 * Bag + remembered contact details (localStorage). Orders are requests: the brand confirms size,
 * price and stock by text / DM, then the customer pays (Cash App / Venmo / Zelle).
 */

export interface BagLine {
  key: string;
  slug: string;
  size: string;
  color: string;
  price: number | null;
  qty: number;
}

export interface Contact {
  name: string;
  phone: string;
  email: string;
  ig: string;
  address: string;
  city: string;
  state: string;
  zip: string;
}

interface StoreValue {
  ready: boolean;
  bag: BagLine[];
  count: number;
  total: number;
  unpriced: boolean;
  bagOpen: boolean;
  openBag: () => void;
  closeBag: () => void;
  add: (line: Omit<BagLine, "key" | "qty">) => void;
  setQty: (key: string, qty: number) => void;
  clearBag: () => void;
  contact: Contact | null;
  saveContact: (c: Contact) => void;
}

const K = { bag: "outlaw.bag.v1", contact: "outlaw.contact.v1" };

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable — keep in memory */
  }
}

const Ctx = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [bag, setBag] = useState<BagLine[]>([]);
  const [contact, setContact] = useState<Contact | null>(null);
  const [bagOpen, setBagOpen] = useState(false);

  useEffect(() => {
    setBag(read(K.bag, []));
    setContact(read(K.contact, null));
    setReady(true);
  }, []);
  useEffect(() => void (ready && write(K.bag, bag)), [bag, ready]);
  useEffect(() => void (ready && contact && write(K.contact, contact)), [contact, ready]);
  useEffect(() => {
    document.documentElement.classList.toggle("is-locked", bagOpen);
  }, [bagOpen]);

  const add = useCallback<StoreValue["add"]>((line) => {
    const key = `${line.slug}|${line.size}|${line.color}`;
    setBag((prev) => {
      const hit = prev.find((l) => l.key === key);
      if (hit) return prev.map((l) => (l.key === key ? { ...l, qty: Math.min(9, l.qty + 1) } : l));
      return [...prev, { ...line, key, qty: 1 }];
    });
    setBagOpen(true);
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setBag((prev) => (qty <= 0 ? prev.filter((l) => l.key !== key) : prev.map((l) => (l.key === key ? { ...l, qty: Math.min(9, qty) } : l))));
  }, []);

  const value = useMemo<StoreValue>(
    () => ({
      ready,
      bag,
      count: bag.reduce((s, l) => s + l.qty, 0),
      total: bag.reduce((s, l) => s + (l.price ?? 0) * l.qty, 0),
      unpriced: bag.some((l) => l.price === null),
      bagOpen,
      openBag: () => setBagOpen(true),
      closeBag: () => setBagOpen(false),
      add,
      setQty,
      clearBag: () => setBag([]),
      contact,
      saveContact: setContact,
    }),
    [ready, bag, bagOpen, add, setQty, contact],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useStore must be used inside <StoreProvider>");
  return v;
}
