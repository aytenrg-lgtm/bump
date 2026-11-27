import React from 'react';

/** Обёртка для экранов, сгенерированных из Figma:
 *  клики — делегированием по data-node-id, скрытие узлов — через CSS. */
export function GenWrap({
  children, on = {}, hide = [], css = '', scope,
}: { children: React.ReactNode; on?: Record<string, () => void>; hide?: string[]; css?: string; scope: string }) {
  const onClick = (e: React.MouseEvent) => {
    let el = e.target as HTMLElement | null;
    while (el && el !== e.currentTarget) {
      const id = el.getAttribute('data-node-id');
      if (id && on[id]) {
        on[id]();
        return;
      }
      el = el.parentElement;
    }
  };
  const sel = (id: string) => `[data-scope="${scope}"] [data-node-id="${id}"]`;
  const style =
    hide.map((id) => `${sel(id)}{display:none!important}`).join('') +
    Object.keys(on).map((id) => `${sel(id)}{cursor:pointer}`).join('') +
    css.replaceAll('&', `[data-scope="${scope}"]`);
  return (
    <div data-scope={scope} onClick={onClick} className="w-full min-h-full">
      <style>{style}</style>
      {children}
    </div>
  );
}
