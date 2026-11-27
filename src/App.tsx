import { StoreProvider, useStore, type Screen } from './store';
import { Snackbar } from './ui';
import { CabinetScreen } from './screens/CabinetScreen';
import { MenuScreen } from './screens/MenuScreen';
import { SchedulesScreen } from './screens/SchedulesScreen';
import { FormScreen } from './screens/FormScreen';
import { ApplySelectScreen, PromoteSelectScreen } from './screens/SelectScreens';
import { BumpScreen } from './screens/BumpScreen';
import { AdScreen } from './screens/AdScreen';
import { HistoryScreen } from './screens/HistoryScreen';

function render(s: Screen, active: boolean) {
  switch (s.name) {
    case 'cabinet': return <CabinetScreen scrollToAds={s.scrollToAds} active={active} />;
    case 'menu': return <MenuScreen from={s.from ?? 'cabinet'} />;
    case 'schedules': return <SchedulesScreen active={active} />;
    case 'form': return <FormScreen mode={s.mode} id={s.id} active={active} />;
    case 'applySelect': return <ApplySelectScreen scheduleId={s.scheduleId} />;
    case 'promoteSelect': return <PromoteSelectScreen active={active} />;
    case 'bump': return <BumpScreen adIds={s.adIds} origin={s.origin} pre={s.pre} active={active} />;
    case 'ad': return <AdScreen adId={s.adId} />;
    case 'history': return <HistoryScreen adId={s.adId} active={active} />;
  }
}

function Device() {
  const { stack } = useStore();
  return (
    <div className="stage">
      <div className="device">
        {stack.map((s, i) => {
          const active = i === stack.length - 1;
          // Ключ по позиции и экрану: экран сохраняет состояние и прокрутку, пока он в стеке
          return (
            <div key={i + ':' + s.name + ('adId' in s ? s.adId : '')} className={`screen noscroll ${active ? '' : 'hidden-screen'}`}>
              {render(s, active)}
            </div>
          );
        })}
        <div id="overlay-root" />
        <Snackbar />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <Device />
    </StoreProvider>
  );
}
