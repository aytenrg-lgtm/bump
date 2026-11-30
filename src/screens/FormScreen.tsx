import { tt, L, isAz } from '../i18n';
import { useMemo, useState } from 'react';
import { useStore, uid, type Schedule } from '../store';
import { DAY_OPTIONS, DEFAULT_DAYS, DEFAULT_TIMES, MAX_TIMES, MIN_TIMES, PRESETS, type PresetKey } from '../data';
import { ordinal, ordinalGen, sortTimes, toMin } from '../logic';
import { BottomBar, Button, Chip, I, NavBar, NavBtn, Popup, SectionTitle } from '../ui';
import { ScheduleSummary } from './SchedulesScreen';
import { TimePicker } from './TimePicker';

type F = { name: string; times: string[]; days: number; preset: PresetKey | null };
const DEFAULTS: F = { name: '', times: DEFAULT_TIMES, days: DEFAULT_DAYS, preset: null };
const same = (a: F, b: F) => a.name.trim() === b.name.trim() && a.days === b.days && a.times.join() === b.times.join() && a.preset === b.preset;

function nextFree(times: string[]) {
  const last = times.length ? toMin(sortTimes(times)[times.length - 1]) : 9 * 60;
  for (let k = 1; k <= 24; k++) {
    const m = (last + k * 60) % (24 * 60);
    const t = `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
    if (!times.includes(t)) return t;
  }
  return '00:00';
}

function autoName(list: Schedule[]) {
  for (let n = 1; ; n++) if (!list.some((s) => s.name === L.autoName(n))) return L.autoName(n);
}

/** 2.2–2.12, 3.2–3.3, 4.8 · Форма графика. */
export function FormScreen({ mode: fmode, id, active }: { mode: 'new' | 'edit' | 'modal'; id?: string; active: boolean }) {
  const { data, setData, back, showToast, mode, setModalPick } = useStore();
  const editing = fmode === 'edit' ? data.schedules.find((s) => s.id === id) : undefined;
  const initial: F = useMemo(
    () => (editing ? { name: editing.name, times: editing.times, days: editing.days, preset: editing.preset } : DEFAULTS),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );
  const [f, setF] = useState<F>(initial);
  const [presetUsed, setPresetUsed] = useState<PresetKey | null>(initial.preset);
  const [expanded, setExpanded] = useState(false);
  const [picker, setPicker] = useState<{ index: number; value: string } | null>(null);
  const [exitAsk, setExitAsk] = useState(false);
  const [confirmEdit, setConfirmEdit] = useState(false);
  const [saving, setSaving] = useState(false);
  const [netErr, setNetErr] = useState(false);

  const changed = !same(f, initial);
  const canReset = !same(f, DEFAULTS) || presetUsed !== null;
  const times = sortTimes(f.times);
  const collapsed = presetUsed !== null && !expanded && times.length > 4;
  const shown = collapsed ? times.slice(0, 4) : times;
  const atMax = times.length >= MAX_TIMES;

  const set = (p: Partial<F>) => setF((x) => ({ ...x, ...p }));

  const applyPreset = (k: PresetKey) => {
    const p = PRESETS.find((x) => x.key === k)!;
    set({ times: p.times, preset: k });
    setPresetUsed(k);
    setExpanded(false);
  };

  const reset = () => {
    if (!canReset) return;
    const prev = { f, presetUsed, expanded };
    setF(DEFAULTS);
    setPresetUsed(null);
    setExpanded(false);
    showToast({
      text: tt('Данные графика сброшены'),
      action: tt('Отменить'),
      bottom: 90,
      onAction: () => {
        setF(prev.f);
        setPresetUsed(prev.presetUsed);
        setExpanded(prev.expanded);
      },
    });
  };

  const doSave = () => {
    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      if (mode.error) {
        setNetErr(true);
        return;
      }
      const name = f.name.trim() || autoName(data.schedules.filter((s) => s.id !== id));
      const sch: Schedule = { id: editing?.id ?? uid(), name, times, days: f.days, preset: f.preset };
      setData((d) => ({
        ...d,
        schedules: editing ? d.schedules.map((s) => (s.id === sch.id ? sch : s)) : [sch, ...d.schedules],
      }));
      if (fmode === 'modal') setModalPick(sch.id);
      back();
      showToast({ text: L.saved(name), icon: true, bottom: fmode === 'modal' ? 90 : 30 });
    }, 700);
  };

  const save = () => {
    if (editing && data.applications.some((a) => a.snap?.id === editing.id)) setConfirmEdit(true);
    else doSave();
  };

  const close = () => (changed ? setExitAsk(true) : back());

  return (
    <div className="bg-[#f6f7fa] min-h-full flex flex-col gap-[5px]">
      <NavBar
        left={<NavBtn onClick={close}>{I.close()}</NavBtn>}
        title={editing ? tt('Изменить график') : tt('Новый график')}
        right={
          <button onClick={reset} className={`text-[15px] text-right w-full ${canReset ? 'text-[#4c88f9]' : 'text-[#b1b8c6]'}`}>
            {tt("Сбросить")}
          </button>
        }
      />

      <div className="bg-white rounded-[21px] px-[15px] py-[20px] flex flex-col gap-[15px]">
        <div className="flex flex-col gap-[10px] py-[5px]">
          <p className="font-medium text-[18px] leading-[normal]">{tt("Время поднятий")}</p>
          <p className="text-[14px] text-[#8d94ad] leading-[normal]">{tt("Поднятия повторяются каждый день")}</p>
        </div>

        <div className="bg-[#f6f7fa] rounded-[14px] px-[15px] relative overflow-hidden">
          {shown.map((t, i) => (
            <div key={t} className="h-[55px] flex items-center gap-[12px] border-b-[0.5px] border-[#eaebf2]">
              {i >= MIN_TIMES && (
                <button onClick={() => set({ times: times.filter((x) => x !== t) })} aria-label={tt("Удалить время")}>
                  {I.remove()}
                </button>
              )}
              <button className="flex-1 flex items-center justify-between h-[40px]" onClick={() => setPicker({ index: i, value: t })}>
                <span className="text-[15px]">{ordinal(i + 1)}</span>
                <span className="flex items-center gap-[9px]">
                  <span className="font-medium text-[15px]">{t}</span>
                  {I.chevDown()}
                </span>
              </button>
            </div>
          ))}
          {collapsed && (
            <div className="h-[55px] relative">
              <div className="absolute inset-0 flex items-center justify-between opacity-30 pointer-events-none">
                <span className="text-[15px]">{ordinal(5)}</span>
                <span className="font-medium text-[15px] pr-[21px]">{times[4]}</span>
              </div>
              <button
                className="absolute inset-0 flex items-center text-[15px] text-[#4c88f9]"
                style={{ background: 'linear-gradient(180deg, rgba(246,247,250,0.1) 0%, rgba(246,247,250,0.82) 26%, #f6f7fa 63%)' }}
                onClick={() => setExpanded(true)}
              >
                {L.showAll(times.length)}
              </button>
            </div>
          )}
          {!collapsed && !atMax && (
            <button className="h-[55px] flex items-center gap-[10px] w-full" onClick={() => setPicker({ index: times.length, value: nextFree(times) })}>
              {I.plus()}
              <span className="text-[15px] text-[#4c88f9]">{tt("Добавить время")}</span>
            </button>
          )}
          {expanded && presetUsed !== null && times.length > 4 && (
            <button className="h-[55px] flex items-center text-[15px] text-[#4c88f9]" onClick={() => setExpanded(false)}>
              {tt("Свернуть")}
            </button>
          )}
          {presetUsed === null && (
            <div className="flex gap-[8px] pt-[10px] pb-[15px] overflow-x-auto noscroll -mr-[15px] pr-[15px]">
              {PRESETS.map((p) => (
                <button key={p.key} onClick={() => applyPreset(p.key)} className="bg-white h-[40px] px-[15px] rounded-[100px] text-[15px] whitespace-nowrap shrink-0">
                  {tt(p.label)}
                </button>
              ))}
            </div>
          )}
        </div>
        {atMax && <p className="text-[13px] text-[#8d94ad] leading-[normal] -mt-[0px]">{tt("Это максимум — 23 поднятия в день")}</p>}

        <div className="flex flex-col gap-[15px] py-[10px]">
          <SectionTitle>{tt("Сколько дней")}</SectionTitle>
          <div className="flex gap-[8px]">
            {DAY_OPTIONS.map((d) => (
              <Chip key={d} flex selected={f.days === d} onClick={() => set({ days: d })}>
                {d}
              </Chip>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[21px] px-[15px] py-[20px] flex flex-col gap-[15px]">
        <label className="bg-[#fafbfb] border border-[#eaebf2] rounded-[14px] h-[54px] px-[15px] flex flex-col justify-center gap-[3px]">
          {f.name && <span className="text-[14px] text-[#8d94ad] leading-[normal]">{tt("Название графика")}</span>}
          <input
            value={f.name}
            onChange={(e) => set({ name: e.target.value })}
            placeholder={tt("Название графика")}
            maxLength={40}
            className="bg-transparent outline-none text-[16px] text-[#212c3a] placeholder:text-[#8d94ad] leading-[normal] w-full p-0"
          />
        </label>
        <div className="bg-[#f6f7fa] rounded-[14px] px-[15px] py-[20px]">
          <ScheduleSummary s={{ times, days: f.days, preset: f.preset }} />
        </div>
      </div>

      <BottomBar>
        <Button onClick={save} loading={saving}>
          {fmode === 'edit' ? tt('Сохранить изменения') : fmode === 'modal' ? tt('Сохранить и выбрать') : tt('Сохранить')}
        </Button>
      </BottomBar>

      {active && picker && (
        <TimePicker
          title={ordinalGen(picker.index + 1)}
          value={picker.value}
          taken={times.filter((_, i) => i !== picker.index)}
          onClose={() => setPicker(null)}
          onDone={(v) => {
            const next = [...times];
            if (picker.index >= times.length) next.push(v);
            else next[picker.index] = v;
            set({ times: sortTimes(next) });
            setPicker(null);
          }}
        />
      )}

      {active && exitAsk && (
        <Popup title={tt("Выйти без сохранения?")} text={tt("Изменения в графике не сохранятся")}>
          <Button
            kind="outline"
            onClick={() => {
              setExitAsk(false);
              back();
            }}
          >
            {isAz() ? 'Çıx' : 'Выйти'}
          </Button>
          <Button onClick={() => setExitAsk(false)}>{tt("Остаться")}</Button>
        </Popup>
      )}

      {active && confirmEdit && (
        <Popup
          title={tt("Сохранить изменения?")}
          text={tt("Там, где график уже применён, поднятия пройдут по прежнему времени. Новое время будет действовать для следующих применений.")}
        >
          <Button kind="outline" onClick={() => setConfirmEdit(false)}>
            {tt("Отмена")}
          </Button>
          <Button
            onClick={() => {
              setConfirmEdit(false);
              doSave();
            }}
          >
            {tt("Продолжить")}
          </Button>
        </Popup>
      )}

      {active && netErr && (
        <Popup title={tt("Внимание!")} text={tt("Пожалуйста, повторите попытку или обратитесь в нашу службу поддержки.")}>
          <Button onClick={() => setNetErr(false)}>{tt("Понятно")}</Button>
        </Popup>
      )}
    </div>
  );
}
