import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { SHOP, type PresetKey } from './data';
import { setLangGlobal, type Lang } from './i18n';

export type Schedule = {
  id: string;
  name: string;
  times: string[];
  days: number;
  preset: PresetKey | null;
};

/** Снимок графика на момент применения (график потом могут изменить или удалить). */
export type Snap = Omit<Schedule, 'id'> & { id?: string };

export type Application = {
  id: string;
  adId: number;
  kind: 'schedule' | 'package';
  snap?: Snap;
  packageCount?: number;
  appliedAt: string; // «27.11.2026, 14:20»
};

export type BumpOrigin = 'schedules' | 'promote' | 'cabinetSingle' | 'ad' | 'history';
export type BumpPreselect = { scheduleId?: string; snap?: Snap; packageCount?: number };

export type Screen =
  | { name: 'cabinet'; scrollToAds?: boolean }
  | { name: 'menu'; from?: 'cabinet' | 'schedules' }
  | { name: 'schedules' }
  | { name: 'form'; mode: 'new' | 'edit' | 'modal'; id?: string }
  | { name: 'applySelect'; scheduleId: string }
  | { name: 'promoteSelect' }
  | { name: 'bump'; adIds: number[]; origin: BumpOrigin; pre?: BumpPreselect }
  | { name: 'ad'; adId: number }
  | { name: 'history'; adId: number };

type Data = {
  schedules: Schedule[];
  counter: number; // для «График N»
  balance: number;
  applications: Application[];
  lastAppliedId: string | null;
};

type Toast = { text: string; action?: string; onAction?: () => void; icon?: boolean; bottom?: number; key: number };

type Ctx = {
  data: Data;
  setData: (fn: (d: Data) => Data) => void;
  stack: Screen[];
  push: (s: Screen) => void;
  back: (n?: number) => void;
  replaceTop: (s: Screen) => void;
  replaceStack: (s: Screen[]) => void;
  toast: Toast | null;
  showToast: (t: Omit<Toast, 'key'>) => void;
  hideToast: () => void;
  mode: { error: boolean; loading: boolean };
  /** Новый график, созданный из модалки «Поднять», — его нужно выбрать при возврате. */
  modalPick: string | null;
  setModalPick: (id: string | null) => void;
  resetAll: () => void;
  lang: Lang;
  setLang: (l: Lang) => void;
};

const KEY = 'tapaz-bump-proto-v1';
const NAV_KEY = 'tapaz-bump-proto-nav-v1';

export const emptyData = (): Data => ({ schedules: [], counter: 0, balance: SHOP.startBalance, applications: [], lastAppliedId: null });

function load<T>(storage: Storage | undefined, key: string): T | null {
  try {
    const raw = storage?.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}
function save(storage: Storage | undefined, key: string, v: unknown) {
  try {
    storage?.setItem(key, JSON.stringify(v));
  } catch {
    /* хранилище недоступно — работаем в памяти */
  }
}
const ls = () => (typeof localStorage !== 'undefined' ? localStorage : undefined);
const ss = () => (typeof sessionStorage !== 'undefined' ? sessionStorage : undefined);

const StoreCtx = createContext<Ctx | null>(null);
export const useStore = () => {
  const c = useContext(StoreCtx);
  if (!c) throw new Error('no store');
  return c;
};

export const uid = () => Math.random().toString(36).slice(2, 9);

/** Ссылки модератора: ?task=1|2|3, ?state=error|loading. */
function readUrl() {
  const q = new URLSearchParams(location.search);
  // Для публикации ссылкой (claude.ai) — те же режимы через хеш: #task-2, #task-2-error, #loading
  const h = location.hash.slice(1);
  const ht = h.match(/task-(\d)/)?.[1] ?? null;
  const hs = h.match(/error|loading/)?.[0] ?? null;
  return { task: q.get('task') ?? ht, state: q.get('state') ?? hs, viaHash: !!(ht || hs) };
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  // Язык: азербайджанский по умолчанию, выбор запоминается на устройстве
  const [lang, setLangState] = useState<Lang>(() => (load<Lang>(ls(), KEY + '-lang') === 'ru' ? 'ru' : 'az'));
  setLangGlobal(lang);
  const setLang = useCallback((l: Lang) => {
    setLangGlobal(l);
    save(ls(), KEY + '-lang', l);
    setLangState(l);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const url = useRef(readUrl()).current;
  const [mode] = useState(() => {
    const saved = load<{ error: boolean; loading: boolean }>(ss(), KEY + '-mode');
    const m = {
      error: url.state === 'error' || (!url.state && !url.task && !!saved?.error),
      loading: url.state === 'loading' || (!url.state && !url.task && !!saved?.loading),
    };
    if (url.state || url.task) save(ss(), KEY + '-mode', m);
    return m;
  });

  const [data, setDataRaw] = useState<Data>(() => {
    let d = load<Data>(ls(), KEY) ?? emptyData();
    if (url.task === '1') d = emptyData();
    if (url.task === '2' && d.schedules.length === 0) {
      d = {
        ...d,
        schedules: [{ id: uid(), name: 'Срочно продать', times: ['10:00', '13:00', '16:00', '19:00'], days: 7, preset: null }],
      };
    }
    return d;
  });

  const [stack, setStack] = useState<Screen[]>(() => {
    if (url.task === '1') return [{ name: 'cabinet' }];
    if (url.task === '2') return [{ name: 'cabinet' }, { name: 'schedules' }];
    if (url.task === '3') return [{ name: 'cabinet', scrollToAds: true }];
    return load<Screen[]>(ss(), NAV_KEY) ?? [{ name: 'cabinet' }];
  });

  // Убираем параметры из адреса, чтобы обновление страницы не сбрасывало сессию.
  useEffect(() => {
    // Восстанавливаем записи истории браузера под текущий стек экранов
    const path = url.viaHash ? location.pathname + location.search : url.task || url.state ? location.pathname : location.href;
    history.replaceState({ depth: 1 }, '', path);
    for (let d = 2; d <= stack.length; d++) history.pushState({ depth: d }, '', path);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => save(ls(), KEY, data), [data]);
  useEffect(() => save(ss(), NAV_KEY, stack), [stack]);

  // Синхронизация со стрелкой «назад» браузера и свайпом в Safari.
  useEffect(() => {
    const onPop = (e: PopStateEvent) => {
      const depth = (e.state && e.state.depth) || 1;
      setStack((s) => (depth < s.length ? s.slice(0, Math.max(1, depth)) : s));
    };
    addEventListener('popstate', onPop);
    return () => removeEventListener('popstate', onPop);
  }, []);

  const [toast, setToast] = useState<Toast | null>(null);
  const tRef = useRef<number | undefined>(undefined);
  const push = useCallback((s: Screen) => {
    window.clearTimeout(tRef.current);
    setToast(null);
    setStack((st) => {
      const next = [...st, s];
      history.pushState({ depth: next.length }, '');
      return next;
    });
  }, []);

  const back = useCallback((n = 1) => {
    setStack((st) => {
      const k = Math.min(n, st.length - 1);
      if (k <= 0) return st;
      history.go(-k);
      return st.slice(0, st.length - k);
    });
  }, []);

  const replaceTop = useCallback((s: Screen) => {
    window.clearTimeout(tRef.current);
    setToast(null);
    setStack((st) => [...st.slice(0, -1), s]);
  }, []);

  const replaceStack = useCallback((s: Screen[]) => {
    setStack(s);
    history.replaceState({ depth: s.length }, '');
  }, []);

  const showToast = useCallback((t: Omit<Toast, 'key'>) => {
    window.clearTimeout(tRef.current);
    setToast({ ...t, key: Date.now() });
    tRef.current = window.setTimeout(() => setToast(null), 5000);
  }, []);
  const hideToast = useCallback(() => {
    window.clearTimeout(tRef.current);
    setToast(null);
  }, []);

  const [modalPick, setModalPick] = useState<string | null>(null);

  const setData = useCallback((fn: (d: Data) => Data) => setDataRaw(fn), []);

  const resetAll = useCallback(() => {
    setDataRaw(emptyData());
    setToast(null);
    setStack([{ name: 'cabinet' }]);
    history.replaceState({ depth: 1 }, '');
    save(ss(), KEY + '-mode', { error: false, loading: false });
    save(ls(), KEY, emptyData());
    save(ss(), NAV_KEY, [{ name: 'cabinet' }]);
    location.reload();
  }, []);

  const value = useMemo<Ctx>(
    () => ({ data, setData, stack, push, back, replaceTop, replaceStack, toast, showToast, hideToast, mode, modalPick, setModalPick, resetAll, lang, setLang }),
    [data, setData, stack, push, back, replaceTop, replaceStack, toast, showToast, hideToast, mode, modalPick, resetAll, lang, setLang],
  );
  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}
