import { tt } from '../i18n';
import { useEffect, useRef, useState } from 'react';
import { Sheet, Button } from '../ui';

const ITEM = 32;
const HOURS = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0'));
const MINS = Array.from({ length: 12 }, (_, i) => String(i * 5).padStart(2, '0'));

function Wheel({ values, value, onChange }: { values: string[]; value: string; onChange: (v: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(Math.max(0, values.indexOf(value)));

  useEffect(() => {
    if (ref.current) ref.current.scrollTop = Math.max(0, values.indexOf(value)) * ITEM;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onScroll = () => {
    const el = ref.current!;
    const i = Math.min(values.length - 1, Math.max(0, Math.round(el.scrollTop / ITEM)));
    setIdx(i);
    onChange(values[i]);
  };

  return (
    <div ref={ref} onScroll={onScroll} className="wheel relative z-10 w-[60px]" style={{ paddingTop: ITEM * 3, paddingBottom: ITEM * 3 }}>
      {values.map((v, i) => {
        const d = Math.abs(i - idx);
        return (
          <div
            key={v}
            onClick={() => ref.current?.scrollTo({ top: i * ITEM, behavior: 'smooth' })}
            className="flex items-center justify-center text-[#212c3a]"
            style={{ height: ITEM, fontSize: d === 0 ? 16 : d >= 3 ? 14 : 15, opacity: d === 0 ? 1 : d === 1 ? 0.6 : d === 2 ? 0.45 : 0.3 }}
          >
            {v}
          </div>
        );
      })}
    </div>
  );
}

/** 2.6 / 2.7 · Выбор времени. */
export function TimePicker({
  title, value, taken, onDone, onClose,
}: { title: string; value: string; taken: string[]; onDone: (v: string) => void; onClose: () => void }) {
  const [h, setH] = useState(value.slice(0, 2));
  const [m, setM] = useState(value.slice(3, 5));
  const cur = `${h}:${m}`;
  const dup = taken.includes(cur);
  return (
    <Sheet
      title={title}
      onClose={onClose}
      footer={
        <>
          {dup && <p className="px-[15px] text-[14px] text-[#ff586d] leading-[normal]">{tt("Это время уже есть в графике — выберите другое")}</p>}
          <div className="px-[15px] pt-[10px] pb-[20px]">
            <Button onClick={() => !dup && onDone(cur)}>{tt("Готово")}</Button>
          </div>
        </>
      }
    >
      <div className="relative px-[16px] pt-[20px] pb-[15px]">
        <div className="absolute left-[16px] right-[16px] rounded-[14px] bg-[#eaebf2]" style={{ top: 20 + ITEM * 3 - 1.5, height: 35 }} />
        <div className="relative flex items-start justify-center gap-[12px]">
          <Wheel values={HOURS} value={h} onChange={setH} />
          <div className="relative z-10 flex items-center text-[16px]" style={{ height: ITEM, marginTop: ITEM * 3 }}>
            :
          </div>
          <Wheel values={MINS} value={m} onChange={setM} />
        </div>
      </div>
    </Sheet>
  );
}
