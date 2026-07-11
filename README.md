# Apex Detailing — Design System

Бібліотека React-компонентів, портована з Astro-сайту **ApexDetailing**. Той самий
дизайн (кольори, шрифти, компоненти), але у форматі, який рендерить **Claude Design**
(claude.ai/design) — живі React-компоненти замість статичного HTML.

## Команди

```bash
npm install          # встановити залежності
npm run dev          # dev-сервер Vite (пісочниця)
npm run build        # зібрати бібліотеку в dist/ (ESM + один CSS-файл)
npm run storybook    # запустити Storybook на http://localhost:6006
npm run build-storybook   # зібрати статичний Storybook у storybook-static/
npm run typecheck    # перевірка типів TypeScript
```

## Дизайн-токени

Визначені у [`src/styles.css`](src/styles.css) через `@theme` (Tailwind v4):

| Група | Токени | Призначення |
|-------|--------|-------------|
| `cobalt` | `cobalt-50/100/500/600/700` | акценти, CTA, посилання |
| `carbon` | `carbon-700/800/900` | текст, темні блоки, футер |
| `clinic` | `clinic-50/100/200/300` | світлі фони, поверхні |
| Шрифти | `font-display` (Playfair Display), `font-sans` (Inter) | заголовки / текст |

Компонентні класи: `.btn-primary` / `.btn-outline` / `.btn-ghost`, `.field` / `.field-label`
/ `.field-error`, `.section-title` / `.section-eyebrow`, `.container-x`, `.hero`.

## Компоненти

**Елементи:** `Button`, `Badge`, `Container`, `SectionHeading`, `TextField`, `SelectField`
**Картки:** `ServiceCard`, `FeatureCard`, `Faq`
**Секції:** `Hero`, `ContactForm`, `SiteHeader`, `SiteFooter`

Кожен компонент має історію в Storybook і типізовані пропси. Приклад:

```tsx
import { Hero, Button } from "apex-design-system";
import "apex-design-system/styles.css";

<Hero
  eyebrow="Детейлінг-студія у Львові"
  title="Apex Detailing"
  subtitle="Естетика вашого авто, захищена технологіями."
  actions={<Button href="#contacts">Онлайн запис</Button>}
/>;
```

## Завантаження в Claude Design

Ця бібліотека спеціально зроблена як «storybook shape» для `/design-sync`:

1. Переконайся, що збірка та Storybook проходять:
   ```bash
   npm run build && npm run build-storybook
   ```
2. У Claude Code, **з цієї папки**, виконай:
   ```
   /design-sync
   ```
3. Скіл знайде `.storybook/`, згенерує превʼю кожного компонента, звірить їх зі
   Storybook-рендером і завантажить у новий проєкт Claude Design.

Після цього дизайн-агент у claude.ai/design будуватиме макети з **твоїх реальних
компонентів** Apex Detailing.
