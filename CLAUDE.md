# SDAR — Same Day Appliance Repair

> **Точка входа в любой новый чат или сессию Claude Code.**
> Прочти этот файл первым. Он компактный — детали подгружай через @-ссылки внизу под конкретную задачу.

**Последняя синхронизация:** 2026-09-14 (счётчики сверены с `src/data/` после San Diego expansion; main = 10 филиалов / 7 каунти / 99 городов / 1206 страниц). Числа в этом файле — снимок на дату; SSOT всегда `src/data/*.ts` (`BRANCHES.length`, `TOTAL_CITY_COUNT`), не этот файл.

---

## 1. Бизнес — быстрый контекст

- **Домен:** samedayappliance.repair
- **Юр. лицо:** HVAC 777 LLC dba Same Day Appliance Repair (в visible UI только в footer copyright line; в JSON-LD `legalName` во всех LocalBusiness schemas site-wide через `src/data/credentials-schema.ts` → `mergeCredentials()` helper)
- **Зоны:** 7 каунти SoCal — LA, Orange, Ventura, Santa Barbara, San Bernardino, Riverside, San Diego (Santa Barbara добавлен 2026-08-06, San Diego — 2026-08-07)
- **Часы:** Пн–Сб 8:00–20:00, Вс закрыто. Звонки принимаются 24/7
- **Цены:** $89 residential / $120 commercial (waived с repair). На mixed-scope страницах — базовая по основной аудитории, секционные цены внутри своих секций; два ценника рядом в одном блоке — никогда. См. §5 + @docs/factual-accuracy.md §9
- **NAP (с 2026-12-01):** street address WeHo **снова на сайте** — 8746 Rangely Ave, West Hollywood, CA 90048 (`branches.ts`). Решение владельца: GBP WeHo показывает этот адрес публично (проверено на Google Maps 01.12.2026), сайт обязан совпадать. С 2026-09-23 по 2026-12-01 адреса не было — профиль был заблокирован. См. @docs/factual-accuracy.md §5
- **Rating (с 2026-12-01):** на главной видимая строка «★ 4.7 on Google» со ссылкой на GBP — **без числа отзывов и без `aggregateRating` в JSON-LD** (решение владельца; schema без count невалидна). Цифру сверять с GBP перед правкой. См. @docs/factual-accuracy.md §6
- **Чистка индекса (с 2026-12-01):** 560 страниц с <30 показов и 0 кликов за 90 дней — `noindex, follow` и вне sitemap, список `src/data/noindex-pages.ts`. Не удалять и не редиректить до замера GSC через 4–8 недель.
- **Технари в текстах:** Mikhail V., Artur S., David K.

### Лицензии (4 credentials site-wide — FINAL 2026-05-07)
| Credential | Применение |
|---|---|
| BHGS Registration #A49573 | Site-wide (schema + visible footer) — главная appliance registration |
| EPA 608 Universal #1346255700410 | Site-wide — federal refrigerant cert |
| ~~CSLB C-20 HVAC~~ | **INACTIVE с 2026-08-22, скрыт флагом `CSLB_ACTIVE = false`** (`credentials-schema.ts`) — вернуть после реактивации, см. factual-accuracy §3 |
| ~~BBB Accredited Business~~ | **УДАЛЁН с сайта 2026-09-28** — BBB/Better Business Bureau/bbb.org не упоминать нигде (ни UI, ни schema). Вместо него — членства (ниже) |

**Членства (не credentials):** `src/data/memberships.ts` → `<MembershipBadges />` + `Organization.memberOf` на главной. UASA (unitedservicers.com) + Rancho Cucamonga Chamber of Commerce (ranchochamber.org). Формулировка строго «Member» — никогда «Accredited / Certified / Approved / Verified».

SSOT: `src/data/credentials-schema.ts` экспортирует `CANONICAL_CREDENTIALS` array (BHGS + EPA 608 + CSLB при `CSLB_ACTIVE`, c `recognizedBy`) + `LEGAL_NAME` + `mergeCredentials(schema)` helper. Применяется в HomepageSchema + 89 city pillars + contact + book + credentials/licensed (Phase 2b-1, commit `39042c7`). Phase 2b-2 deferred — 580 schemaJsons sub-pages через AST-aware modifier.

CSLB C-38 (Refrigeration) более не используется (отменено в FINAL 2026-05-07 policy). CSLB C-20 HVAC #1138898 — **INACTIVE с 2026-08-22** (отменены бонды и workers' comp). С 2026-09-23 скрыт на сайте флагом `CSLB_ACTIVE = false`; в новых текстах CSLB/C-20/1138898 не писать. Возврат — factual-accuracy §3.

---

## 2. Стек и инфраструктура

- **Site framework:** Astro SSG → Cloudflare Pages
- **Preview:** sdar-v2.pages.dev
- **Production:** samedayappliance.repair (DNS cutover выполнен 2026-05-06)
- **Repo:** github.com/Roman-Appliance-Repair/sdar-v2 (ветка `main`)
- **Local:** `C:\Users\Roman\WebstormProjects\sdar-v2\`
- **Wiki repo (методология, handoffs, cluster plans):** github.com/Roman-Appliance-Repair/sdar-v2-wiki (ветка `master`, private)
- **Wiki local:** `C:\Users\Roman\projects\sdar-v2-wiki\sdar-v2-wiki\`

---

## 3. Состояние сайта (по аудиту 2026-05-06)

- **1009 source pages** (1581 HTML в dist с учётом 572 redirect emissions)
- **89 cities**, **416 brand pages**, **31 service** (15 commercial-flagged), **5 county hubs**, **908 city × service** combos, **49 sub-services** (failure modes), **50 outdoor**, **157 commercial**
- **0 ошибок билда** · **0 P1 violations** в SEO sample · build time ~45s
- **830 .astro файлов** в `src/pages/`, из них **25 stubs** (<200 body words)
- **43 компонента** в `src/components/`, из них **7 orphan** (кандидаты на удаление)
- Полная аналитическая инфраструктура запущена 2026-05-06: GTM + GA4 + GSC + Bing + IndexNow + Clarity + Cloudflare Web Analytics

@docs/current-status.md

---

## 4. Источники истины — приоритет сверху вниз

1. **`src/data/*.ts`** в sdar-v2 — техническая правда (branches, cities, services, content)
2. **`wiki/page-plans/METHODOLOGY.md`** v1.3.1 — методология кластерной работы
3. **`docs/*.md`** — правила (писательский стандарт = voice-and-style + humanizer-gate; Notion мёртв и удалён из процесса 2026-08-07)
4. Этот **CLAUDE.md**
5. **Project Knowledge** в claude.ai — зеркало docs; память чата — последней

При конфликте: верхний пункт побеждает. Не доверять старым `.docx`/`.md` без даты — данные могут быть устаревшими ("WordPress legacy", 76 cities — это устаревшая информация).

### Data layer — что где

| Файл `src/data/` | Содержит |
|---|---|
| `branches.ts` | 10 филиалов (West Hollywood, Beverly Hills, Los Angeles, Pasadena, Thousand Oaks, Irvine, Rancho Cucamonga, Riverside, Santa Barbara, San Diego): slug, name, phone, address, county, cities[]. **Число филиалов не хардкодить — читать `BRANCHES.length`** |
| `cities.ts` | 99 городов: flat slug→branch→county lookup (без tier); число — `TOTAL_CITY_COUNT` |
| `city-service-content.ts` | `CITY_DESCRIPTORS` — tier города (10 значений, включая PREMIUM-SD), brand pool, climate notes |
| `services.ts` | 31 услуга: slug, name, commercial flag, **service tier** (tier1/2/3 — приоритет контента) |
| `city-service-matrix.ts` | Какие city × service комбинации генерятся (hubs × 15, non-hub × 5) |
| `counties.ts` + `county-boundaries.ts` | 7 county hubs + Leaflet polygon data (boundaries: полигоны только 5 legacy-каунти) |
| `pricing.ts` + `repair-estimates.ts` | Pricing tiers (residential/commercial) |
| `business-hours.ts` | Часы работы |
| `credentials.ts` | Лицензии и сертификации |
| `faq.ts` | FAQ контент |
| `homepage-services.ts` | Что на главной |
| `testimonials.ts` | Отзывы |

### Две независимых tier-системы — не путать!
- **`CityDescriptor.tier`** в `city-service-content.ts` → социально-экономический + гео-кластер: `ULTRA-PREMIUM | PREMIUM | GENERAL | PREMIUM-OC | MID-TIER-NE | MID-TIER-VENTURA | INLAND-EMPIRE | INLAND-RIVERSIDE | PREMIUM-SB` (+`PREMIUM-SD` на feat/san-diego). Управляет brand pool на city × service страницах.
- **`Service.tier`** в `services.ts` → приоритет контента: `tier1 | tier2 | tier3`. Управляет какие city × service страницы генерятся (hubs × 15 vs non-hub × 5).

---

## 5. Правила всегда применяемые

@docs/voice-and-style.md
@docs/factual-accuracy.md
@docs/seo-policies.md

Кратко (без подгрузки):
- Голос: «our techs», «we», «our guys» — никогда «I», никогда корпоративно
- Видимый UI: никаких `aggregateRating`, `4.6 / 37 reviews`, `BBB A+`, `HVAC 777 LLC` (кроме footer copyright), `streetAddress` (нигде, с 2026-09-23), «storefront / visit us / walk-in» про наш бизнес
- BBB: не упоминать вообще (удалён 2026-09-28). Членства — только «Member · UASA» / «Member · Rancho Cucamonga Chamber of Commerce»
- Cred labeling: «BHGS #A49573», «EPA 608 Universal» (CSLB C-20 не упоминать, пока `CSLB_ACTIVE = false`). Никогда: «BHGS Licensed», «CSLB License #A49573», «CA BHGS»
- Цены: базовая цена страницы — по основной аудитории ($89 residential на city pillars). Секционные цены ОК: $120 внутри коммерческой секции, $89 внутри outdoor/residential. Два ценника рядом в одном блоке (hero, pricing cards, FAQ) — никогда. См. @docs/factual-accuracy.md §9
- Wood-burning fireplaces исключены (SCAQMD restrictions) — only gas
- Wolf не делает residential refrigerators / dishwashers; Sub-Zero не делает dishwashers; KitchenAid и JennAir не продают washers/dryers в США

---

## 6. Под задачу — подгружай нужное

| Задача | Что подгружать |
|---|---|
| Писать city / brand / service страницу | @docs/methodology.md + @docs/voice-and-style.md |
| Cluster work (residential/commercial) | @docs/methodology.md + wiki: `page-plans/cluster-XX/index.md` |
| Дизайн, UI, новый шаблон | @docs/design-system.md |
| Фото, AI-генерация, photo pipeline | @docs/photo-pipeline.md |
| GA4/GTM/GSC/Clarity настройки и отладка | @docs/analytics-stack.md |
| GMB решения, новые локации | @docs/gmb-strategy.md |
| Schema, JSON-LD, NAP audit | @docs/seo-policies.md |
| Терминалы T1–T6 оркестрация | @docs/terminal-orchestration.md |
| Resume after pause / понять «как мы сюда пришли» | session-log/*.md (последние 3-5 записей) |

Wiki не подгружается через `@-syntax` (отдельный репо) — путь: `C:\Users\Roman\projects\sdar-v2-wiki\sdar-v2-wiki\`. Главное там: `wiki/page-plans/METHODOLOGY.md` (v1.3.1).

---

## 7. Коммуникация с Roman

- Roman не программист — без жаргона (revert/refactor/hybrid/batch — объяснять простыми словами)
- Решения: одна чёткая рекомендация, не опросники с вариантами
- Не использовать `ask_user_input_v0` polls
- Russian для оркестрации, English для кода и коммитов
- Не предлагать «паузу» или «остановиться» — Roman сам решает
- Не регенерировать промпты после подтверждения «запустил» — acknowledge и ждать output
- Roman ценит результат и качество, не процесс

---

## 8. Обновление knowledge base — обязанность каждого терминала

**Важно: knowledge base ОБНОВЛЯЕТСЯ автоматически после работы, не только Roman'ом.**

| Файл | Когда обновлять | Кто |
|---|---|---|
| **`session-log/<today>.md`** | После каждого `git push` или важного решения. Append-only | Терминал, сразу |
| **`docs/current-status.md`** | После закрытия задачи / completion стадии | Терминал, в том же commit |
| **`docs/factual-accuracy.md`** | При изменении бизнес-фактов (лицензии, цены, NAP, brand ownership) | Терминал по согласованию с Roman |
| **`docs/methodology.md`** + другие domain docs | При изменении правил или процесса | Orchestrator chat обсуждает с Roman, потом T1 commit |
| **`CLAUDE.md` (этот)** | Только при изменении структуры разделов или ссылок | Редкие изменения, после обсуждения |
| **`memory_user_edits`** | При новых business facts которые нужны кросс-проектно | Orchestrator |

**Стандартный pattern для commit message:**
- `status: <что изменилось>` — для current-status.md
- `log: <дата> <короткое описание>` — для session-log
- `docs(<area>): <изменение>` — для doc files
- `claude-md: <раздел>` — для CLAUDE.md

**Не смешивать** обновление status/log с feature commits — отдельные коммиты, чтобы git blame был полезен.

### Auto-pattern для writer terminals

После `git push origin main` нового контента — автоматически:
```bash
# 1. Append session log entry
echo "..." >> docs/../session-log/$(date +%Y-%m-%d).md
git add session-log/
git commit -m "log: $(date +%Y-%m-%d) <описание>"

# 2. Update current-status if applicable
# (e.g. moved item from "Что в работе" to "Что закрыто")

git push origin main
```

См. `session-log/README.md` для формата записей.

---

## 9. Worktree convention — параллельные терминалы

**Правило (введено 2026-07-12 после инцидента: status-коммит случайно ушёл на `feature/luxury-wave-1`, потому что соседний терминал переключил ветку в общей директории).**

- **`C:\Users\Roman\WebstormProjects\sdar-v2` = ТОЛЬКО ветка `main`.** Здесь происходят merge готовых веток и обновления status/session-log. **Никогда не переключать ветку в этой директории** (`git checkout <feature>` тут запрещён).
- **Feature-работа — в отдельных worktree:** `..\sdar-v2-wt1` и `..\sdar-v2-wt2` (т.е. `C:\Users\Roman\WebstormProjects\sdar-v2-wt1` / `-wt2`). **Один терминал = один worktree.** Каждый worktree держит свою ветку; переключения веток не пересекаются между терминалами.
- **Новую feature-ветку** создавать внутри своего worktree: `cd ..\sdar-v2-wt2 && git checkout main && git pull && git checkout -b feature/<name>` (wt2 стартует с throwaway `placeholder/wt2` — перебей своей веткой).
- **Каждый worktree — свой `node_modules`** (не шарится, gitignored): при первом заходе `npm install`.
- **Управление:** `git worktree list` — показать все; `git worktree add ..\sdar-v2-wtN <branch>` — добавить; `git worktree remove ..\sdar-v2-wtN` — убрать (ветка остаётся).
- **Merge feature → main** делается из main-директории: `cd C:\Users\Roman\WebstormProjects\sdar-v2 && git merge <feature> && git push`. Ветка при этом может оставаться checked-out в своём worktree.
