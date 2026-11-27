import { Sheet, I } from '../ui';
import { useStore, type BumpOrigin } from '../store';
import { adsDative } from '../logic';

/** 6.4 · «Выберите услугу». Работает только «Поднять», VIP и Премиум — вне сценария. */
export function ServiceSheet({ adIds, onClose, origin }: { adIds: number[]; onClose: () => void; origin: BumpOrigin }) {
  const { push } = useStore();
  return (
    <Sheet title="Выберите услугу" onClose={onClose}>
      <div className="flex flex-col gap-[15px] px-[15px] pb-[35px]">
        <p className="text-[15px] text-[#212c3a] leading-[normal]">Выбранная вами услуга будет применена к {adsDative(adIds.length)}</p>
        <div className="flex flex-col gap-[10px]">
          <button
            className="bg-[#f6f7fa] rounded-[14px] h-[75px] flex items-center gap-[10px] px-[15px] py-[10px] text-left"
            onClick={() => {
              onClose();
              push({ name: 'bump', adIds, origin });
            }}
          >
            <div className="flex-1 flex flex-col gap-[4px]">
              <div className="flex items-center gap-[5px]">
                <span className="font-medium text-[14px]">Поднять</span>
                <img alt="" src="fa/6fffa.svg" className="size-[10px]" />
              </div>
              <span className="text-[10px]">Поднятие в поиске на первое место</span>
            </div>
            {I.chevRight()}
          </button>
          <div className="bg-[#f6f7fa] rounded-[14px] h-[75px] flex items-center gap-[10px] pr-[15px] overflow-hidden">
            <div className="flex-1 flex flex-col justify-center">
              <div className="flex flex-col gap-[4px] pl-[15px] py-[10px]">
                <div className="flex items-center gap-[5px]">
                  <span className="font-medium text-[14px]">VIP</span>
                  <img alt="" src="fa/90b59.svg" className="h-[10px] w-[11px]" />
                </div>
                <span className="text-[10px]">Поднятие в поиске и показ в специальном разделе</span>
              </div>
              <div className="bg-[#ff3d00] self-start px-[4px] py-[5px] rounded-tr-[7px] rounded-bl-[7px] text-[10px] text-white leading-none">+ ПОДНЯТИЕ КАЖДЫЙ ДЕНЬ</div>
            </div>
            {I.chevRight()}
          </div>
          <div className="bg-[#f6f7fa] rounded-[14px] h-[75px] flex items-center gap-[10px] pr-[15px] overflow-hidden">
            <div className="flex-1 flex flex-col justify-center">
              <div className="flex flex-col gap-[4px] pl-[15px] py-[10px]">
                <div className="flex items-center gap-[5px]">
                  <span className="font-medium text-[14px]">Премиум</span>
                  <img alt="" src="fa/0b692.svg" className="h-[10px] w-[12px]" />
                </div>
                <span className="text-[10px]">Поднятие в поиске и показ на главной странице</span>
              </div>
              <div className="bg-[#ff9f2b] self-start px-[4px] py-[5px] rounded-tr-[7px] rounded-bl-[7px] text-[10px] text-white leading-none">+ ПОДНЯТИЕ КАЖДЫЙ ДЕНЬ + VIP</div>
            </div>
            {I.chevRight()}
          </div>
        </div>
      </div>
    </Sheet>
  );
}
