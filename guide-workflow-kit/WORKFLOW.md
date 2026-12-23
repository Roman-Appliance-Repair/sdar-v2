# Интерактивные гайды «parts diagram»: весь процесс

Этот файл для новой сессии Claude Code. Прочитай его целиком, прежде чем делать следующий гайд.
Готовые примеры гайдов на сайте:
- `/services/refrigerator-repair/amana-parts-diagram/`
- `/services/washer-repair/kenmore-parts-diagram/`
- `/services/dishwasher-repair/kenmore-parts-diagram/`
- ещё около 40 гайдов: `grep parts-diagram src/data/article-pages.ts`

Репозиторий: `Roman-Appliance-Repair/sdar-v2`. Рабочая ветка — та, что назначена сессии. В `main` пушим только после того, как Роман скажет «переноси».

---

## 0. Ключи и доступы — ничего копировать не нужно

| Что | Где живёт | Что делать |
|---|---|---|
| **Gemini API key** (генерация картинок) | Сетевой секрет облачного окружения **Default**, имя «Gemini API key», хост `generativelanguage.googleapis.com` | В облачной сессии в окружении Default ключ подставляется **автоматически**. В запросе пишем `Authorization: Bearer proxy-injected`, прокси заменяет это на настоящий ключ. Сам ключ сессия не видит и печатать его не должна |
| То же, но на своём компьютере | aistudio.google.com/apikey | `export GEMINI_KEY=...`, тогда `scripts/gen.sh` возьмёт его |
| Кредиты Gemini | aistudio.google.com/billing | Ошибка **402** = кредиты кончились. Попроси Романа пополнить и дай ему **пошаговую** инструкцию. Потом повтори запросы (см. `gen.sh`, `g_retry`) |
| IndexNow | Ключ публичный: `32c2d9cecb72408cbd6f91136388e33a` (лежит в `public/<key>.txt`) | POST на api.indexnow.org, см. §9 |
| Превью для Романа | Инструмент `mcp__claude-artifacts__publish_files` | Сначала загрузить схему инструмента: ToolSearch `select:mcp__claude-artifacts__publish_files` |
| Cloudflare deploy | Сам: push в `main` → Cloudflare Pages выкатывает за 2–5 минут | Если новые картинки не отдаются на проде, нужна очистка кэша CF (у Романа есть токен в `secrets\cf-purge-token.txt`; через чат ключ **не просить никогда**) |

**Правила безопасности:** ключи не просим вставлять в чат, не печатаем, не кладём в файлы репозитория.

---

## 1. Что такое гайд

Страница `src/pages/services/<раздел>/<бренд>-parts-diagram.astro` + файл данных `src/data/cutaways/<бренд>-<прибор>.ts`.
Компонент `CutawayDiagram` рисует:
- **3 фото-разреза** (виды). На компьютере стоят рядом, на телефоне переключаются кнопками. Поверх фото лежат кликабельные полигоны деталей;
- карточку детали: что делает, как ломается, можно ли проверить самому, цена;
- кнопку **«Run it / Run a load / Run a cycle»**: пошагово показывает, как работает прибор. Слова-детали подсвечены и ведут к детали на фото, по фото идут линии потока (вода, воздух, жар);
- кнопку **«Not cooling / Won't drain»**: порядок, в котором техник проверяет поломку;
- режим **«Years later»**: 4 детали получают пару фото «хорошая / изношенная»;
- **чипы симптомов** (FIG. 02): красным подсвечено то, что проверяем первым, синим — следующее.

Тип данных — `examples/types.ts`, полный пример — `examples/amana-refrigerator.ts`.

---

## 2. Порядок работы (один гайд ≈ один заход)

1. **Факты и цены — только с наших страниц.** Найди страницу бренда (`src/pages/brands/<бренд>-<прибор>-repair.astro`), симптомные страницы (`services/<раздел>/<бренд>-not-*.astro`) и соседние гайды (`src/data/cutaways/*.ts`). Ничего не выдумывать.
2. **Цены (решение Романа 2026-12-23):** если на наших страницах для одной детали разные вилки, берём **более высокую** из существующих. Страницу бренда, на которую ставим ссылку, **поднимаем** до этих цен. Пиши таблицу «было → стало».
3. **factual-accuracy §1.2:** на каждой странице, которую трогаешь, убери:
   - утверждения про общие или взаимозаменяемые запчасти между брендами («cross-reference», «same parts», «shared platform parts», «our inventory covers X, Y, Z»);
   - географию логистики («ships from Louisville / Benton Harbor»).

   Факт «бренд X принадлежит Y» и штаб-квартиру оставить можно.
4. **Картинки** (§3–5).
5. **Файл данных** `.ts` (§6).
6. **Страница** — скрипт копирует соседний гайд (§7).
7. **Ссылки** на новый гайд (§7).
8. **Проверки** (§8).
9. **Коммит, пуш в ветку, превью**, отчёт Роману по-русски (§9).
10. После «переноси» — push в `main`, проверка прода, IndexNow (§10).

---

## 3. Генерация картинок

```bash
mkdir -p $SCRATCH/xx && cd $SCRATCH/xx && source /path/to/guide-workflow-kit/scripts/gen.sh
```

Нужно сгенерировать:
- **3 вида × 3 варианта** (1024x1024). Обычно:
  - вид спереди с открытой дверцей;
  - вид без панели (морозилка без задней стенки, низ, дно);
  - машинный отсек / под мойкой.
- **4 пары до/после** (1024x768): деталь чистая и та же деталь после лет без ухода. Имена файлов пар потом = **ключи деталей из negParts**.
- **hero** (1792x784).

Все запросы запускать параллельно (`&`, потом `wait`).

**Хвост промпта для разрезов (обязательно):**
```
Photorealistic, even soft light, sharp focus throughout. No people, no hands, no text, no logos, no readable numbers or letters, control dial markings blank.
```
**Хвост для пар:** `Close-up photo, soft even light, sharp focus. No people, no hands, no fingers, no text, no logos, no readable numbers.`

**Промпт вида** — описывай реальное устройство конкретно, деталь за деталью и где она стоит. Пример (Amana, морозилка):
```
The freezer compartment of a top-freezer refrigerator with the rear panel removed, seen straight on: the finned aluminum evaporator coil filling the back wall, a small evaporator fan with a black plastic blade at the top right, a bare defrost heater along the bottom of the coil, a small round defrost thermostat clipped to a coil tube, and the defrost drain opening below.
```
Для сложных приборов Роман требовал сверяться с **реальными референсами** (фото разобранных юнитов, partselect-диаграммы): детали должны стоять там, где они стоят в жизни. После генерации внимательно сверь.

**Hero (правила фото):**
```
Photorealistic wide photo, 21:9, eye level, shot from five meters back. A bright <room>. The left 40 percent of the frame: plain white cabinets and an empty counter, nothing else. At 52 to 60 percent of the frame width, <прибор, дверца открыта>. At about 68–70 percent of the width, one appliance technician in a dark navy polo and dark cap stands facing the <прибор>, looking into it, his whole body visible from cap to shoes. From 76 to 100 percent of the width, an empty plain wall and floor. Exactly one person. No text, no logos.
```
Что проверить: левые 40% пустые (там ляжет текст), ровно один человек, целиком, справа запас до края, прибор не закрыт человеком.

Потом:
```bash
SHARP=/home/user/sdar-v2/node_modules/sharp node scripts/sheet.cjs a1 a2 a3 b1 b2 b3 c1 c2 c3 gc gn ... h1
```
Посмотри `sheet.jpg` (инструментом Read) и выбери лучшие. Плохие перегенерируй с уточнённым промптом. Типичные проблемы:
- уплотнитель посудомойки выходит круглым, как у стиралки;
- ТЭН — спиралью вместо петли;
- человек стоит у самого края кадра.

---

## 4. Координаты

```bash
SHARP=.../sharp node scripts/grid.cjs a3 b3 c3   # -> a3g.png с сеткой: красные линии через 100 px, синие через 50
```
Открой `*g.png` и для каждого вида запиши:
- **viewBox** `[x,y,w,h]` — рамка обрезки в координатах исходника 1024×1024;
- **полигоны деталей** в тех же исходных координатах. Большие (корпус, камера) ставь первыми, мелкие сверху. Кольцо (уплотнитель) рисуется `<path fill-rule="evenodd">`;
- **anchor** — точка для линии-указателя, внутри полигона;
- **hidden paths** — линии потоков (вода `cold`, жар `hot`);
- места, где на фото есть читаемый текст или наклейка: их размоем.

---

## 5. Обработка картинок

Отредактируй `CONFIG` в `scripts/process.cjs` (prefix, heroDir, views с viewBox и блюром, pairs, hero) и запусти. Получится:
- `public/images/guides/<prefix>/cutaway-<вид>.webp` (×1.5), `-960.webp` (×1), `.jpg`;
- `public/images/guides/<prefix>/<деталь>-clean.webp` / `-neglected.webp` (760×570);
- `public/images/<heroDir>/hero.{webp,jpg}` 1920×840, плюс `hero-960`, `hero-640`.

`baseSize` в данных = `[w×1.5, h×1.5]` — скрипт печатает его сам.

---

## 6. Файл данных

Скопируй `examples/amana-refrigerator.ts` и замени всё. Ключевые поля:
- `scope`: уникальный короткий код (amr, kmw, kmdw…); он же идёт в CSS страницы;
- `views[]`: key, label, alt, baseImage, baseSize, viewBox, hidden, flows, shapes, anchor;
- `parts`: для каждой детали `c` (категория · «you can check» / «technician»), `n` (название), `b` (что делает), `w` (как ломается + цена). Тексты короткие, человеческим языком;
- `brew` (Run it): шаги. `t()` делает слово кликабельным; `cool` — какие детали подсветить, `flows` — какие линии, `view` — какой вид показать, `sc` — текст для режима «years later»;
- `steam` (проверки по порядку), `negParts` (4 ключа = имена файлов пар), `negCap`, `symptoms` (8 чипов).

Голос: «our techs», без «I». Запрещённые фразы — `docs/voice-and-style.md §2`. Цена диагностики $89, «waived with the repair».

---

## 7. Страница и ссылки

Пример — `examples/build-page-amana-fridge.py` (и `build-page-kenmore-washer.py`). Логика скрипта:
1. Взять соседний гайд того же раздела как основу.
2. Заменить блок `faqs` (5 вопросов), импорт данных, slug, canonical, eyebrow, title, heroImageTitle, `<CutawayDiagram data=...>`, h2, schema (serviceType, name, description, breadcrumb).
3. Задать CSS-пропорцию трёх колонок `.cut.multi.<scope> .scenes`: доли = w/h каждого viewBox (например `.79fr 1fr .6fr`).
4. Регэкспом заменить cut-note и абзацы раздела 03.
5. Переписать секции 01, 04–09 функцией `sect(num, html)`: регэксп `<!-- NN ... -->.*?</section>`.
6. `assert` на description ≤ 160 символов и на то, что старый бренд не остался в теле страницы.

**Ссылки на новый гайд** — по одной на каждой из этих страниц:
- хаб раздела (`src/pages/services/<раздел>.astro`, список parts diagram);
- страница бренда или пиллар (`src/pages/brands/...`);
- симптомная страница бренда;
- соседние гайды: в строке «Also:» перед ` <a href="/book/">Book online</a> or call {phone}.`

Дальше:
- URL добавить в `src/data/article-pages.ts`;
- в `scripts/check-quote-sheet.mjs` поднять ожидаемое число страниц на +1.

**Важно:** вызовы `ed()`, которые прошли до упавшего `assert`, уже записаны на диск. Прежде чем перезапускать скрипт, откати их (`git checkout <файл>`).

---

## 8. Проверки

```bash
npm run build > b.log 2>&1; grep -c "page(s) built" b.log      # 1 = OK
git checkout scripts/git-ctime-map.json scripts/git-mtime-map.json   # билд их меняет, не коммитим
node scripts/check-hero-fold.mjs        # 53/53
node scripts/check-quote-sheet.mjs      # "2 FAILED, 200 passed" — эти 2 известные, норма
grep -ciE "aggregateRating|BBB|1138898|CSLB C-20|peace of mind|hassle-free|look no further|top-of-the-line|second to none|certified technicians" dist/<путь>/index.html  # 0
```
- На каждой странице со ссылкой ровно 1 ссылка на гайд.
- **Playwright** (`scripts/test-diagram.cjs`; поменяй URL, деталь для клика на компьютере и вид + деталь для клика на телефоне):
  ```bash
  (cd dist && python3 -m http.server 4321 &) ; node test-diagram.cjs ; pkill -f "http.server 4321"
  ```
  Ожидаем: число полигонов = число деталей, карточка открывается и на компьютере, и на телефоне, ошибок 0. Посмотри скриншот `d-all.png`: рамки должны лежать на своих деталях.
- Если на телефоне клик «не сработал», проверь две вещи: деталь должна быть на том виде, на который переключили, и её не должна закрывать кнопка чата.

---

## 9. Коммит, превью, отчёт

- `git add` — только явные пути: данные, страница, страницы со ссылками, `article-pages.ts`, `check-quote-sheet.mjs`, `public/images/guides/<prefix>`, `public/images/<heroDir>`.
- Два коммита:
  1. `feat(guides): <Brand> <appliance> interactive parts diagram`;
  2. `log: <дата> ...` — строка в `session-log/<дата>.md`.
- Push в рабочую ветку.
- Превью:
  ```bash
  python3 scripts/stage.py services/<раздел>/<slug> $SCRATCH/xxst > files.json
  ```
  Получится около 43 файлов. Передай их в `publish_files` с заголовком `"<Name> Parts Diagram (preview)"` и иконкой `diagram`. Роману говорить «создал превью», **не** «опубликовал».
- Отчёт Роману по-русски, коротко, без жаргона:
  - что внутри;
  - какие цены подняты (таблица «было → стало»);
  - какие ошибки фактов убраны;
  - на скольких страницах ссылки;
  - что проверки прошли;
  - вопрос «Переносим? Следующим предлагаю …».

---

## 10. Перенос на сайт (после «переноси»)

```bash
git fetch -q origin main && git log --oneline HEAD..origin/main | wc -l   # должно быть 0
git push -q origin HEAD:main
```
Через 3–5 минут проверить прод:
```bash
U=https://samedayappliance.repair
curl -s "$U/services/<раздел>/<slug>/?v=1" | grep -o "<title>[^<]*"       # правильный title (не "Page Not Found")
n=0; for f in $(cd public && ls images/guides/<prefix>/* images/<heroDir>/*); do [ "$(curl -s "$U/$f" | md5sum)" = "$(md5sum < public/$f)" ] && n=$((n+1)); done; echo $n   # = числу файлов (обычно 23)
curl -s $U/sitemap-0.xml | grep -c "<slug>"                                  # 1
curl -s -o /dev/null -w "%{http_code}" -X POST https://api.indexnow.org/indexnow -H 'Content-Type: application/json' \
 -d '{"host":"samedayappliance.repair","key":"32c2d9cecb72408cbd6f91136388e33a","keyLocation":"https://samedayappliance.repair/32c2d9cecb72408cbd6f91136388e33a.txt","urlList":["<URL гайда>","<URL страниц со ссылками>"]}'   # 200
```
Если md5 не совпадают, а pages.dev уже отдаёт новые файлы, значит виноват кэш Cloudflare: нужна очистка (docs/methodology.md §5.1).

---

## 11. Что уже сделано и что дальше

**Сделано (около 40):**
- холодильники: Sub-Zero, Samsung, LG, GE, Whirlpool, Maytag, Kenmore, Frigidaire, Amana; ледогенератор Whirlpool;
- стиралки: LG, Samsung, Whirlpool, Maytag, Speed Queen, Amana, GE, Kenmore;
- сушилки: Whirlpool, GE, LG, Maytag, Kenmore;
- посудомойки: Bosch, Miele, Whirlpool, KitchenAid, Frigidaire, Maytag, Samsung, LG, GE, Kenmore;
- плиты: Wolf, Viking, Thermador, GE, Whirlpool; духовка;
- микроволновки GE, Whirlpool; измельчитель;
- коммерция (Hobart и др.); outdoor: Traeger, газовый камин, уличный обогреватель.

Полный список: `grep parts-diagram src/data/article-pages.ts`.

**Очередь:** холодильник KitchenAid → запасные: сушилка Frigidaire, стиралка Electrolux, микроволновка LG, холодильник Bosch, холодильник GE Café.

**Известные хвосты, Роману ещё не сообщены:**
- страницы микроволновок KitchenAid и Maytag: старые низкие цены и утверждения про общие запчасти;
- цены на посудомойки KitchenAid ниже, чем у платформы Whirlpool.

---

## 12. Как общаться с Романом

- По-русски, без жаргона, одна рекомендация, без опросников.
- Не повторяться, беречь токены.
- «Да, переноси и делай X» значит: текущий гайд в `main` + проверка прода + IndexNow, потом строим X на ветке, превью, отчёт, вопрос «переносим?».
- Если Gemini отвечает 402 — подробная пошаговая инструкция, как пополнить, без ругани и без «где взять» без ответа.
