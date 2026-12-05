# content-entities: лог изменений kidtivitylab

## 2026-12-05, пилот 10 страниц (ключи)

DeepSeek (scripts/content/deepseek-rewrite.mjs, брифы briefs-keywords.json, факты facts.md, правила keyword-rules.md), затем ручная правка.

Отброшено или исправлено в черновиках:
- Хабы 6-7, 8-10, quiet time, active games: DeepSeek заполнил блок milestones тем, что вехами не является (вехи 5 лет на странице 6-7, пустой список на 8-10, тезисы AAP и рекомендации CDC по активности как «вехи»). Блоки удалены.
- moreLinks с несуществующими адресами (/indoor-activities, /calm-down-activities, /ages/4) на quiet time и active games; на этих шаблонах moreLinks не выводится. Удалены.
- Age 4: вехи привязаны к неподходящим активностям (Salt Tray Writing к «держит карандаш», Animal Walk Race к «ловит мяч», Guess the Sound к «отвечает на вопросы»), заменены. Ссылка на статью описывала игры, которых в ней нет. «Cereal» в Muffin Tin Color Sort заменено на материалы из активности.
- Age 8-10: вопрос «можно ли без взрослого» с правилом про шарики до 8 лет заменён на «насколько участвовать взрослому».
- Активности: hook hide and seek длиннее 120 знаков (схема бы упала); ключ в FAQ, ломавший фразу («balloon games for kids at a birthday party», «keep the balloon up safe»); вариант для малышей с шариком до 3 лет убран; плотность freeze dance и balloon снижена до ~10 на 1000.
- Блог: вернул вопрос FAQ про подготовку к школе, который DeepSeek удалил; дефисы «4-year-olds» вместо «4 year olds».
- Числа вида «6 year olds» в тексте хабов приведены к «6-year-olds» (H1 и title без изменений).

Шаблоны: ListingEditorial.h1, metaTitle ({count}); у активностей meta_title и headings (steps, why, learning, variations, problems, faq).

Замер после (scripts/content/measure-keywords.mjs, локальная сборка; ключ на 1000 слов / заголовков с ключом или вариантом / FAQ с ключом или вариантом):
age 6-7 1.4 / 3 / 3 из 6, age 8-10 1.2 / 2 / 4 из 6, age 4 1.9 / 4 / 4 из 6, quiet time 5.1 / 5 / 5 из 6, active games 4.1 / 4 / 5 из 6, blanket fort ~13 / 3 / 4 из 4, hide and seek ~13 / 3 / 4 из 4, freeze dance ~10 / 3 / 2 из 4, balloon keep up ~10 / 3 / 3 из 4, блог 3.0 / 4 / 2 из 5.
До: 0-3.7 на 1000, 0-2 заголовка.

Замер скрипта исправлен: <header> внутри <main> (H1 и интро страницы) больше не вырезается. Цифры конкурентов в measure.md от 05.12 сняты старой версией и могут быть занижены у сайтов с <header> внутри <article>.

Базовая точка для оценки: GSC 05.09-04.12.2026 по 10 страницам в pilot-pages.json (поле gsc). Сравнить через 4-6 недель после деплоя.

## 2026-12-05, главная

Ключ: fun activities for kids at home (кластер: fun activities for kids 4 400, activities to do with kids 1 000, things to do with kids at home 390, fun activities for kids at home 320, activities for kids at home 320). «activities for kids» и «kids activities» в топе локальные (Yelp, афиши городов), «indoor activities for kids» оставлен за /situations/indoor/.

Тексты в src/data/home.json (DeepSeek + правка): title и H1 с ключом, подзаголовок, блок «Fun activities for kids by age» (7 хабов с числом активностей), заголовки разделов, FAQ из 6 вопросов с разметкой FAQPage.
Исправлено в черновике: ключи FAQ q/a вместо question/answer (шаблон бы не вывел), description 164 знака, «zero prep» заменено на проверенное «most take 10 minutes or less to set up» (72 из 76 активностей), подписи возрастов 3 и 6-7 не соответствовали активностям.

Замер: было 442 слова, ключ 0, 0 заголовков; стало 871 слово, 4.6 на 1000, ключ в title и H1, 4 заголовка из 14 с ключом или вариантом, 2 в первых 120 словах. У конкурентов из топа точной фразы 0 на всех 7 страницах.
