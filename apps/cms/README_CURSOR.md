# ТЗ для Cursor — фронт (Next.js) под текущую CMS

## 0) Принципы
* CMS уже готова и живёт в `apps/cms`. Не изменять её код и конфиги.
* Работаем только в `apps/web` и `packages/*`.
* Данные берём через REST Strapi v5; только GET.

## 1) Технологии фронта
* Next.js 14+ (App Router), TypeScript, React Server Components.
* TailwindCSS, shadcn/ui (Card, Button, Badge, Separator, Dialog), lucide-react.
* Шрифты: Forum (h1–h3), Cormorant Garamond (текст), Montserrat (UI) — кириллица.
* Валидация ответов (минимальная) — Zod.
* SEO через generateMetadata.

## 2) ENV (локалка)
`apps/web/.env.example`:
```env
NEXT_PUBLIC_API_URL=http://localhost:1337
NEXT_PUBLIC_ASSETS_BASE=http://localhost:1337
NEXT_PUBLIC_SITE_URL=http://localhost:3000
REVALIDATE_TOKEN=dev-token
```

## 3) Настройка изображений
`apps/web/next.config.ts`:
```typescript
export default {
  images: {
    remotePatterns: [
      { protocol: 'http', hostname: 'localhost', port: '1337', pathname: '/uploads/**' }
    ]
  }
}
```

## 4) Маршруты (минимальный MVP)
* `/` — Главная (секции: свежие истории, последние столкновения, хроника)
* `/stories`, `/stories/[slug]`
* `/entities`, `/entities/[slug]` (ОНИ)
* `/events`, `/events/[slug]`
* `/locations`, `/locations/[slug]`
* `/objects`, `/objects/[slug]`
* `/technologies`, `/technologies/[slug]`
* `/archive`, `/archive/[slug]` (archive-box)
* `/tags/[slug]`
* `/search` (клиентский поиск, простая форма)
* `404/500`

## 5) Запросы к API (примеры — адаптируй под фактические pluralName)

### Список историй:
```
GET /api/stories?populate[cover]=*&populate[era]=*&sort=publishedAt:desc&pagination[page]=1&pagination[pageSize]=12
```

### История по slug:
```
GET /api/stories?
  filters[slug][$eq]={slug}
  &populate[cover]=*
  &populate[era]=*
  &populate[persons]=*
  &populate[locations]=*
  &populate[objects]=*
  &populate[faculties]=*
  &populate[technologies]=*
  &populate[fragments]=*
  &populate[tags]=*
  &populate[entities]=*
```

### ОНИ по slug:
```
GET /api/onis?
  filters[slug][$eq]={slug}
  &populate[cover]=*
  &populate[gallery]=*
  &populate[era]=*
  &populate[locations]=*
  &populate[events]=*
  &populate[tags]=*
```

### Encounters (последние 6):
```
GET /api/encounters?populate[entity]=*&populate[location]=*&sort[0]=date:desc&pagination[pageSize]=6
```

**Примечание:** Если в CMS имена другие (например, `archive-boxes`, `dream-categories`), использовать фактические.

## 6) Слой данных
`apps/web/src/lib/api.ts`:
* `getJSON<T>(path, { searchParams, next: { revalidate } })` — общая функция.
* Три хелпера: `fetchList`, `fetchBySlug`, `fetchById`.
* Обработка ошибок: если `!res.ok` → бросить подробный Error.

## 7) Компоненты
`apps/web/src/components/`:
* **Base:** PageTitle, CardGrid, BadgeList, MetaRow, Markdown, Gallery.
* **Rel:** RelationGrid (универсальные блоки связей), EncounterCard.
* **Entities:** EntityHeader (код, класс=20 enum, Threat I–V, Affinity-чипсы), фильтры.

## 8) Страницы — данные/UX
* Списки — серверные компоненты с `revalidate: 300`.
* Детальные — `revalidate: 600`.
* Фильтры: era, tag, class (для ОНИ), location; прокинуть через URL-параметры.
* Состояния: loading / empty / error.

## 9) Типы
`packages/types` — базовые интерфейсы (Story, Oni, Event, Location, Encounter, Tag) и generic-обёртка Strapi `{ data, meta }`. Zod-схемы — минимум для Oni и Story.

## 10) UI-стиль
* Тёмный, «архив-пыль», тонкие разделители, шрифтовые пары как согласовано.
* Акценты — через цвет факультета/тэги, но без «аляпистости».

## 11) Acceptance Criteria
* `apps/cms/**` не изменён (проверяется diff'ом).
* Все заявленные маршруты открываются и рендерят данные c локального Strapi без ошибок.
* SEO мета загружается с сущности.
* Пагинация и фильтры работают (минимум era/tag для stories; class/threat для ОНИ).
* Lighthouse Desktop ≥ 85 (Perf/BestPractices).
* нет хардкода URL — всё из `NEXT_PUBLIC_API_URL`.

## Локальный запуск (после миграции)
```bash
# в корне монорепо
npm i
npm run dev:cms     # в одном терминале
npm run dev:web     # во втором
# или
npm run dev         # параллельно (npm-run-all)
```

---

**Важно:** Все изменения должны быть совместимы с существующей CMS и не нарушать её работу. Фронтенд должен корректно работать с API Strapi v5 и отображать все созданные коллекции.
