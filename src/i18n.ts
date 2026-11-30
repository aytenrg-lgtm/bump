// Языки прототипа: азербайджанский по умолчанию, русский — переключателем в подвале, как на сайте.
// Переводы — из таблицы «Тексты «График поднятий» — перевод» (столбец «Азербайджанский», иначе «Вариант Claude (AZ)»)
// и со скриншотов сайта. Тексты, помеченные «// нет в таблице», перевела Claude — их стоит проверить.

export type Lang = 'az' | 'ru';
let current: Lang = 'az';
export const setLangGlobal = (l: Lang) => {
  current = l;
};
export const getLang = () => current;
export const isAz = () => current === 'az';

const AZ: Record<string, string> = {
  // Кабинет
  'График поднятий': '«İrəli çək» qrafiki',
  'Новинка': 'Yeni',
  'Личный счёт': 'Şəxsi hesab',
  'Пополнить': 'Balansı artır',
  'Баланс объявлений': 'Elan balansı',
  'Остаток объявлений в рамках пакета.': 'Paket çərçivəsində qalan elanlar.',
  'Срок окончания пакета': 'Paketin bitmə tarixi',
  'Продлить': 'Uzat',
  'Бизнес': 'Biznes',
  'История операций': 'Əməliyyat tarixçəsi',
  'Мои карты': 'Mənim kartlarım',
  'Лимиты': 'Limitlər',
  'Мои объявления': 'Mənim elanlarım',
  'Рекламировать': 'Reklam et',
  'На сайте (8)': 'Hazırda saytda (8)',
  'Ожидают оплаты (0)': 'Ödəniş gözləyir (0)',
  'Истекшие (0)': 'Müddəti başa çatmış (0)',
  'На проверке (0)': 'Yoxlanışda (0)',
  'Отклоненные (0)': 'Dərc olunmamış (0)',
  'Архив (0)': 'Arxiv (0)',
  'Баку, сегодня 13:09': 'Bakı, Bu gün, 13:09',
  'Главная': 'Əsas',
  'Избранное': 'Seçilmişlər',
  'добавить': 'Yeni elan',
  'Сообщения': 'Mesajlar',
  'Кабинет': 'Kabinet',
  // Подвал
  'Помощь': 'Yardım',
  'О проекте': 'Layihə haqqında',
  'Правила размещения': 'Qaydalar',
  'Пользовательское соглашение': 'İstifadəçi razılaşması',
  'Политика конфиденциальности': 'Məxfilik siyasəti',
  'Договор публичной оферты': 'Ümumi oferta müqaviləsi',
  'Администрация сайта не несет ответственности за содержание рекламных баннеров и размещенных объявлений.':
    'Saytın Administrasiyası reklam bannerlərinin və yerləşdirilmiş elanların məzmununa görə məsuliyyət daşımır.',
  'Azərbaycan dili': 'Русский язык',
  // Меню
  'Меню': 'Menyu',
  'Основное': 'Şəxsi kabinet',
  'Пакеты': 'Paketlər',
  'Баланс': 'Balans',
  'Инвойсы': 'İnvoyslar',
  'Профиль': 'Profil',
  'Выйти': 'Çıxış',
  // Раздел графиков
  'Создать': 'Yarat',
  'У вас пока нет графиков': 'Hələ qrafikiniz yoxdur',
  'Задайте время и количество дней поднятий один раз — и применяйте к нужным объявлениям без повторной настройки':
    'İrəli çəkmə vaxtını və gün sayını bir dəfə təyin edin — sonra təkrar ayarlamadan istədiyiniz elanlara tətbiq edin',
  'Время': 'Vaxt',
  'Количество дней': 'Günlərin sayı',
  'Количество поднятий': 'İrəli çəkmələrin sayı',
  'Применить к объявлениям': 'Elanlara tətbiq et',
  '+ Новый график': '+ Yeni qrafik',
  'Управление графиком': 'Qrafikin idarə edilməsi',
  'Изменить': 'Düzəliş et',
  'Удалить': 'Sil',
  'Объявления, к которым применён этот график, продолжат подниматься до конца оплаченного срока':
    'Bu qrafikin tətbiq olunduğu elanlar ödənilmiş müddətin sonunadək irəli çəkilməyə davam edəcək',
  'Оставить': 'Saxla',
  'Достигнут лимит графиков': 'Qrafik limiti dolub',
  'Можно создать до 3 графиков. Чтобы добавить новый, удалите один из них':
    'Ən çox 3 qrafik yarada bilərsiniz. Yenisini əlavə etmək üçün birini silin',
  'Понятно': 'Aydındır',
  // Форма
  'Новый график': 'Yeni qrafik',
  'Изменить график': 'Qrafikə düzəliş et',
  'Сбросить': 'Sıfırla',
  'Время поднятий': 'İrəli çəkmə vaxtı',
  'Поднятия повторяются каждый день': 'İrəli çəkmələr hər gün təkrarlanır',
  'Добавить время': 'Vaxt əlavə et',
  'Каждый час': 'Hər saat',
  'Каждые 2 часа': 'Hər 2 saatdan bir',
  'Каждые 3 часа': 'Hər 3 saatdan bir',
  'Каждый час, с 00:00 до 22:00': 'Hər saat, 00:00-dan 22:00-dək',
  'Каждые 2 часа, с 00:00 до 22:00': 'Hər 2 saatdan bir, 00:00-dan 22:00-dək',
  'Каждые 3 часа, с 00:00 до 21:00': 'Hər 3 saatdan bir, 00:00-dan 21:00-dək',
  'Свернуть': 'Gizlət',
  'Это максимум — 23 поднятия в день': 'Bu, maksimumdur — gündə 23 irəli çəkmə',
  'Сколько дней': 'Neçə gün',
  'Название графика': 'Qrafikin adı',
  'Сохранить': 'Yadda saxla',
  'Сохранить изменения': 'Dəyişiklikləri yadda saxla',
  'Сохранить и выбрать': 'Yadda saxla və seç',
  'Данные графика сброшены': 'Qrafik məlumatları sıfırlandı',
  'Отменить': 'Geri qaytar',
  'Выйти без сохранения?': 'Yadda saxlamadan çıxılsın?',
  'Изменения в графике не сохранятся': 'Qrafikdəki dəyişikliklər yadda saxlanılmayacaq',
  'Выйти из формы': 'Çıx',
  'Остаться': 'Qal',
  'Сохранить изменения?': 'Dəyişikliklər yadda saxlanılsın?',
  'Там, где график уже применён, поднятия пройдут по прежнему времени. Новое время будет действовать для следующих применений.':
    'Qrafikin artıq tətbiq olunduğu elanlarda irəli çəkmələr əvvəlki vaxtda keçiriləcək. Yeni vaxt növbəti tətbiqlərə şamil olunacaq.',
  'Отмена': 'Ləğv et',
  'Продолжить': 'Davam et',
  'Внимание!': 'Diqqət!',
  'Пожалуйста, повторите попытку или обратитесь в нашу службу поддержки.':
    'Zəhmət olmasa, yenidən cəhd edin və ya dəstək xidmətimizə müraciət edin.',
  'Это время уже есть в графике — выберите другое': 'Bu vaxt artıq qrafikdə var — başqasını seçin',
  'Готово': 'Hazırdır',
  // Модалка «Поднять»
  'Сменить': 'Dəyişdir',
  'Создать график': 'Qrafik yarat',
  'Выберите график': 'Qrafiki seçin',
  'Выбрать': 'Seç',
  'Поднять объявление': 'Elanı irəli çək',
  'Объявление поднимется на первое место среди всех объявлений и в результатах поиска.':
    'Elan bütün və axtarış nəticələrinin içində birinci yerə qalxacaq.',
  'Срок услуги': 'Xidmətin müddəti',
  'Способ оплаты': 'Ödəniş üsulu',
  'Банковская карта': 'Bank kartı',
  'Оплата в терминалах': 'Terminallarda ödəniş',
  'Оплатить': 'Ödə',
  'На вашем Личном счёте нет достаточной суммы. Пожалуйста, пополните баланс.':
    'Şəxsi hesabınızda kifayət qədər vəsait yoxdur. Zəhmət olmasa, balansı artırın.',
  'Оплата успешно выполнена': 'Ödəniş uğurla həyata keçirildi',
  'Дата платежа': 'Ödəniş tarixi',
  'Услуга': 'Xidmət',
  // «Рекламировать»
  'Выберите объявления, которые вы хотите продвигать.': 'Reklam etmək istədiyiniz elanları seçin.',
  'За раз можно выбрать не более 12 объявлений.': 'Bir dəfəyə ən çox 12 elan seçmək olar.',
  'Выберите услугу': 'Xidməti seçin',
  'Поднять': 'İrəli çək',
  'Поднятие в поиске на первое место': 'Axtarış nəticələrində birinci yerə qaldırılması',
  'Поднятие в поиске и показ в специальном разделе': 'Axtarışda birinci yerə qaldırılması və xüsusi bölmədə göstərilməsi',
  'Премиум': 'Premium et',
  'Поднятие в поиске и показ на главной странице': 'Axtarışda birinci yerə qaldırılması və əsas səhifədə göstərilməsi',
  '+ ПОДНЯТИЕ КАЖДЫЙ ДЕНЬ': '+ HƏR GÜN İRƏLİ ÇƏK',
  '+ ПОДНЯТИЕ КАЖДЫЙ ДЕНЬ + VIP': '+ HƏR GÜN İRƏLİ ÇƏK + VIP',
  // Страница объявления
  'Подробнее': 'Ətraflı',
  'Следующее поднятие': 'Növbəti irəli çəkmə',
  'от 1,50 ₼': '1,50 ₼-dan',
  'от 3,00 ₼': '3,00 ₼-dan',
  'от 5,20 ₼': '5,20 ₼-dan',
  'от 7,00 ₼': '7,00 ₼-dan',
  'Все категории': 'Bütün kateqoriyalar',
  'Электроника': 'Elektronika',
  'Мобильные телефоны': 'Telefonlar',
  'Номер объявления:': 'Elanın nömrəsi:',
  'Дней до деактивации:': 'Bitmə müddəti:',
  '5 дней': '5 gün',
  'Обновлено :': 'Yeniləndi:',
  'Просмотры': 'Baxış sayı',
  'Контакты': 'Əlaqə',
  'В избранных': 'Seçilmişlərdə',
  'Город': 'Şəhər',
  'Баку': 'Bakı',
  'Марка': 'Marka',
  'Модель': 'Model',
  'Цвет': 'Rəng',
  'Память': 'Yaddaş',
  'Редактировать': 'Düzəliş et',
  'Удалить объявление': 'Elanı sil',
  'Сим-карт': 'SIM-kart sayı', // нет в таблице
  'Доставка?': 'Çatdırılma?', // нет в таблице
  'Да': 'Bəli',
  'Читать далее': 'Davamını oxu', // нет в таблице
  '8 объявлений': '8 elan',
  'Объявления магазина': 'Mağazanın elanları', // нет в таблице
  'Все': 'Hamısı',
  'Магазин': 'Mağaza',
  'Открыто': 'Açıqdır', // нет в таблице
  'до 23:00': '23:00-dək', // нет в таблице
  // История
  'История поднятий': 'İrəli çəkmə tarixçəsi',
  'Графики': 'Qrafiklər',
  'Активные': 'Aktiv',
  'Завершённые': 'Başa çatmış',
  'Активно': 'Aktivdir',
  'Завершено': 'Başa çatıb',
  'Дата применения': 'Tətbiq tarixi',
  'Выполнено': 'İcra olunub',
  'Повторить': 'Təkrarla',
};

/** Перевод строки интерфейса. Тексты продавца (описание объявления) не переводятся. */
export function tt(s: string): string {
  return current === 'az' ? AZ[s] ?? s : s;
}

// ---- Числа и шаблоны ----

/** Окончание азербайджанского порядкового числительного: 1-ci, 3-cü, 6-cı, 9-cu. */
function ordSuffix(n: number) {
  const d = n % 10;
  const tens = Math.floor(n / 10) % 10;
  const byDigit: Record<number, string> = { 1: 'ci', 2: 'ci', 3: 'cü', 4: 'cü', 5: 'ci', 6: 'cı', 7: 'ci', 8: 'ci', 9: 'cu' };
  if (d) return byDigit[d];
  const byTens: Record<number, string> = { 1: 'cu', 2: 'ci', 3: 'cu', 4: 'cı', 5: 'ci', 6: 'cı', 7: 'ci', 8: 'ci', 9: 'cı' };
  return byTens[tens] ?? 'ci';
}
/** Окончание исходного падежа: 12-dən, 6-dan. */
function ablSuffix(n: number) {
  const d = n % 10;
  const tens = Math.floor(n / 10) % 10;
  const byDigit: Record<number, string> = { 1: 'dən', 2: 'dən', 3: 'dən', 4: 'dən', 5: 'dən', 6: 'dan', 7: 'dən', 8: 'dən', 9: 'dan' };
  if (d) return byDigit[d];
  const byTens: Record<number, string> = { 1: 'dan', 2: 'dən', 3: 'dan', 4: 'dan', 5: 'dən', 6: 'dan', 7: 'dən', 8: 'dən', 9: 'dan' };
  return n % 100 === 0 ? 'dən' : byTens[tens] ?? 'dən';
}

export const L = {
  ordinal: (i: number) => (isAz() ? `${i}-${ordSuffix(i)} irəli çəkmə` : `${i}-е поднятие`),
  pickerTitle: (i: number) => (isAz() ? `${i}-${ordSuffix(i)} irəli çəkmənin vaxtı` : `Время ${i}-го поднятия`),
  days: (n: number, ru: string) => (isAz() ? `${n} gün` : ru),
  bumps: (n: number, ru: string) => (isAz() ? `${n} dəfə` : ru),
  adsDative: (n: number, ru: string) => (isAz() ? `Seçdiyiniz xidmət ${n} elana tətbiq olunacaq` : `Выбранная вами услуга будет применена к ${ru}`),
  canCreateMore: (n: number) => (isAz() ? `Daha ${n} qrafik yarada bilərsiniz` : `Можно создать ещё ${n}`),
  deleteTitle: (name: string) => (isAz() ? `«${name}» qrafiki silinsin?` : `Удалить график «${name}»?`),
  saved: (name: string) => (isAz() ? `«${name}» qrafiki yadda saxlanıldı` : `График «${name}» сохранён`),
  autoName: (n: number) => (isAz() ? `Qrafik ${n}` : `График ${n}`),
  autoNameRe: () => (isAz() ? /^Qrafik (\d+)$/ : /^График (\d+)$/),
  showAll: (n: number) => (isAz() ? `Hamısını göstər (${n})` : `Показать все ${n}`),
  selected: (n: number, max: number) => (isAz() ? `${max}-${ablSuffix(max)} ${n} seçilib` : `Выбрано ${n} из ${max}`),
  continueN: (n: number) => (isAz() ? `Davam et (${n})` : `Продолжить (${n})`),
  pkg: (c: number) => (isAz() ? `${c} dəfə (8 saatdan bir)` : `${c} ${c === 3 ? 'раза' : 'раз'} (каждые 8 часов)`),
  pkgService: (c: number) => (isAz() ? `Axtarışda irəli çəkmə / ${c} dəfə (8 saatdan bir)` : `Поднятие в поиске / ${c} ${c === 3 ? 'раза' : 'раз'} (каждые 8 часов)`),
  scheduleService: (name: string) => (isAz() ? `«${name}» qrafiki üzrə irəli çəkmə` : `Поднятие по графику «${name}»`),
  account: (sum: string) => (isAz() ? `Şəxsi hesab (${sum} ₼)` : `Личный счёт (${sum} ₼)`),
  late: (now: string, list: string[]) =>
    isAz()
      ? `Hazırda saat ${now}, buna görə ${list.length > 1 ? list.slice(0, -1).join(', ') + ' və ' + list[list.length - 1] : list[0]} irəli çəkmələri sabah keçiriləcək.`
      : `Сейчас ${now}, поэтому поднятия в ${list.length > 1 ? list.slice(0, -1).join(', ') + ' и ' + list[list.length - 1] : list[0]} пройдут завтра.`,
  today: (t: string) => (isAz() ? `Bu gün, ${t}` : `Сегодня, ${t}`),
  tomorrow: (t: string) => (isAz() ? `Sabah, ${t}` : `Завтра, ${t}`),
  doneOf: (n: number, m: number) => (isAz() ? `${m}-${ablSuffix(m)} ${n}` : `${n} из ${m}`),
  adNumber: (num: string) => (isAz() ? `Elanın nömrəsi: ${num}` : `Номер объявления: ${num}`),
  legal: () =>
    isAz()
      ? ['"Ödə" düyməsini sıxmaqla siz Tap.az-ın ', 'İstifadəçi razılaşmasını', ' və ', 'Ofertasını', ' qəbul etdiyinizi təsdiqləmiş olursunuz.']
      : ['Нажимая кнопку «Оплатить», вы подтверждаете согласие с ', 'Пользовательским соглашением', ' и ', 'Офертой', ' Tap.az'],
};
