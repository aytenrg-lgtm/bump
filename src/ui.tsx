import React from 'react';
import { createPortal } from 'react-dom';
import { useStore } from './store';

/** Слой оверлеев внутри «телефона» (шторки, попапы, снекбар). */
export function Layer({ children }: { children: React.ReactNode }) {
  const el = document.getElementById('overlay-root');
  return el ? createPortal(children, el) : null;
}

const Icon = ({ src, w, h, className = '' }: { src: string; w: number; h: number; className?: string }) => (
  <img alt="" src={src} width={w} height={h} className={`block shrink-0 ${className}`} style={{ width: w, height: h }} />
);
export const I = {
  back: () => <Icon src="fa/61ab1.svg" w={10} h={17} />,
  close: () => <Icon src="fa/0d158.svg" w={15} h={15} />,
  more: () => <Icon src="fa/41b2c.svg" w={30} h={30} />,
  chevDown: () => <Icon src="fa/4899e.svg" w={12} h={7} />,
  remove: () => <Icon src="fa/333ee.svg" w={20} h={20} />,
  plus: () => <Icon src="fa/plus.svg" w={18} h={18} />,
  radioOn: () => <Icon src="fa/radio-on.svg" w={21} h={21} className="-m-[0.5px]" />,
  radioOff: () => <Icon src="fa/radio-off.svg" w={21} h={21} className="-m-[0.5px]" />,
  bump: (s = 15) => <Icon src="fa/bump-arrow.svg" w={s} h={s} />,
  chevRight: () => <Icon src="fa/chev-right.svg" w={10} h={17} />,
  chevSmall: () => <Icon src="fa/chev-small.svg" w={8} h={14} />,
};

/** Навигационная панель 60px. */
export function NavBar({ left, title, right, border }: { left?: React.ReactNode; title?: React.ReactNode; right?: React.ReactNode; border?: boolean }) {
  return (
    <div className={`bg-white flex h-[60px] items-center justify-between px-[15px] shrink-0 w-full sticky top-0 z-10 ${border ? 'border-b-[0.5px] border-[#f1f3f7]' : ''}`}>
      <div className="flex h-[60px] items-center w-[95px] shrink-0">{left}</div>
      <div className="flex-1 min-w-0 text-center font-medium text-[16px] text-[#212c3a] truncate">{title}</div>
      <div className="flex h-[60px] items-center justify-end w-[95px] shrink-0">{right}</div>
    </div>
  );
}

export function NavBtn({ onClick, children, className = '' }: { onClick?: () => void; children: React.ReactNode; className?: string }) {
  return (
    <button onClick={onClick} className={`h-[60px] flex items-center ${className}`}>
      {children}
    </button>
  );
}

type BtnKind = 'primary' | 'outline' | 'danger' | 'light';
export function Button({
  children, onClick, kind = 'primary', h = 50, disabled, className = '', loading,
}: { children?: React.ReactNode; onClick?: () => void; kind?: BtnKind; h?: number; disabled?: boolean; className?: string; loading?: boolean }) {
  const cls = {
    primary: 'bg-[#4c88f9] text-white',
    outline: 'bg-white border border-[#4c88f9] text-[#4c88f9]',
    danger: 'bg-white border border-[#ff586d] text-[#ff586d]',
    light: 'bg-[#dae8ff] text-[#4c88f9]',
  }[kind];
  return (
    <button
      onClick={disabled || loading ? undefined : onClick}
      className={`${cls} flex items-center justify-center px-[15px] rounded-[14px] w-full text-[15px] ${disabled ? 'opacity-40' : ''} ${className}`}
      style={{ height: h }}
    >
      {loading ? <span className="block size-[20px] rounded-full border-2 border-white/40 border-t-white" style={{ animation: 'spin .8s linear infinite' }} /> : children}
    </button>
  );
}

/** Нижняя панель с кнопкой (закреплена внизу экрана). */
export function BottomBar({ children, white }: { children: React.ReactNode; white?: boolean }) {
  return (
    <div className={`sticky bottom-0 z-10 w-full px-[15px] pt-[10px] pb-[20px] mt-auto ${white ? 'bg-white' : ''}`}>{children}</div>
  );
}

/** Попап по центру (компонент Pop-up). */
export function Popup({ title, text, children }: { title: string; text?: string; children: React.ReactNode }) {
  return (
    <Layer>
      <div className="absolute inset-0 z-40 bg-black/40 anim-fade" />
      <div className="absolute inset-0 z-50 flex items-center justify-center px-[15px] pointer-events-none">
        <div className="pointer-events-auto bg-white rounded-[14px] w-full flex flex-col gap-[20px] items-center pt-[25px] px-[20px] pb-[20px] anim-pop">
          <div className="flex flex-col gap-[10px] w-full text-center">
            <p className="font-medium text-[16px] text-[#212c3a] leading-[normal]">{title}</p>
            {text && <p className="text-[15px] text-[#8d94ad] leading-[normal]">{text}</p>}
          </div>
          <div className="flex gap-[10px] w-full">{children}</div>
        </div>
      </div>
    </Layer>
  );
}

/** Нижняя шторка (Modal sheet). */
export function Sheet({ title, onClose, children, footer }: { title: string; onClose: () => void; children: React.ReactNode; footer?: React.ReactNode }) {
  return (
    <Layer>
      <div className="absolute inset-0 z-40 bg-black/40 anim-fade" onClick={onClose} />
      <div className="absolute left-0 right-0 bottom-0 z-50 bg-white rounded-t-[14px] anim-up max-h-[92%] flex flex-col">
        <div className="h-[15px] flex items-center justify-center shrink-0">
          <div className="w-[65px] h-[4px] rounded-[2.5px] bg-[#eaebf2]" />
        </div>
        <div className="h-[45px] flex items-center pl-[15px] shrink-0">
          <p className="flex-1 font-medium text-[16px] text-[#212c3a]">{title}</p>
          <button onClick={onClose} className="w-[60px] h-full flex items-center justify-end px-[15px]">
            {I.close()}
          </button>
        </div>
        <div className="overflow-y-auto noscroll sheet-body">{children}</div>
        {footer}
      </div>
    </Layer>
  );
}

/** Снекбар (глобальный). */
export function Snackbar() {
  const { toast, hideToast } = useStore();
  if (!toast) return null;
  return (
    <div
      key={toast.key}
      className="absolute left-[15px] right-[15px] z-[60] bg-[rgba(7,7,7,0.8)] rounded-[14px] min-h-[54px] px-[15px] py-[10px] flex items-center gap-[15px] anim-snack"
      style={{ bottom: toast.bottom ?? 30 }}
    >
      <div className="flex-1 flex items-center gap-[10px] min-w-0">
        {toast.icon && <img alt="" src="fa/snack-check.svg" className="size-[20px] shrink-0" />}
        <p className="text-[15px] text-white leading-[normal]">{toast.text}</p>
      </div>
      {toast.action && (
        <button
          className="text-[15px] text-[#f6f7fa] underline shrink-0"
          onClick={() => {
            toast.onAction?.();
            hideToast();
          }}
        >
          {toast.action}
        </button>
      )}
    </div>
  );
}

export function Radio({ on }: { on: boolean }) {
  return <span className="shrink-0 size-[20px] flex items-center justify-center">{on ? I.radioOn() : I.radioOff()}</span>;
}

export function Chip({ children, selected, onClick, orange, flex }: { children: React.ReactNode; selected?: boolean; onClick?: () => void; orange?: boolean; flex?: boolean }) {
  const base = 'h-[40px] px-[15px] rounded-[100px] flex items-center justify-center text-[15px] whitespace-nowrap shrink-0';
  const cls = orange
    ? selected ? 'bg-[#ff4f08] text-white' : 'bg-[#f6f7fa] text-[#212c3a]'
    : selected ? 'bg-[#dae8ff] border border-[#4c88f9] text-[#4c88f9]' : 'bg-[#f6f7fa] text-[#212c3a]';
  return (
    <button onClick={onClick} className={`${base} ${cls} ${flex ? 'flex-1 min-w-0 px-0' : ''}`}>
      {children}
    </button>
  );
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return <p className="font-medium text-[18px] text-[#212c3a] leading-[normal] py-[5px]">{children}</p>;
}
