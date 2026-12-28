# AGENTS.md — Instrukcje dla agentów AI / Agent Guidelines

Ten plik informuje wszystkie agenty pracujące nad projektem **Biblia — Architektura Słowa**, z jakich skilli, standardów jakości i bramek weryfikacyjnych korzysta to repozytorium.

## 1. Aktywne skille projektu (`.agents/skills/`)

W środowisku lokalnym zainstalowano **57 skilli** w `.agents/skills/` (katalog jest w `.gitignore`, aby nie publikować w publicznym repo zewnętrznych / source-available pakietów). Jeśli dany skill nie jest obecny na innej maszynie, stosuj poniższe reguły ręcznie.

### Skille użyte do projektu UI, audytu i wdrożenia v6
- **Kierunek i przegląd UI:** `ui-workflow`, `frontend-design`, `ui-review`, `ui-polish`, `ux-copy`
- **Design engineering i ruch:** `emil-design-engineering`, `make-interfaces-feel-better`, `web-animation-design`, `web-design-guidelines`
- **Dostępność i responsywność:** `accessibility-review`, `responsive-layout`, `web-quality-audit`
- **Bezpieczeństwo i pełny audyt inżynierski:** `security-audit`, `full-audit` (oraz soczewki: `audit-as-a11y-eng`, `audit-as-backend-eng`, `audit-as-design-eng`, `audit-as-dx-eng`, `audit-as-frontend-eng`, `audit-as-perf-eng`, `audit-as-prod-readiness`, `audit-as-repo-maintainer`, `audit-as-structural-eng`, `audit-as-ux-eng`)

### Pozostałe zainstalowane pakiety w `.agents/skills/` (dostępne na żądanie)
- **Design system & UX research:** `design-critique`, `design-handoff`, `design-system`, `ui-compare`, `user-research`, `research-synthesis`, `vercel-react-best-practices`, `responsive-tests`
- **Superpowers (workflow inżynierski):** `brainstorming`, `writing-plans`, `executing-plans`, `subagent-driven-development`, `dispatching-parallel-agents`, `systematic-debugging`, `test-driven-development`, `verification-before-completion`, `requesting-code-review`, `receiving-code-review`, `finishing-a-development-branch`, `using-git-worktrees`, `using-superpowers`, `diagnosing-superpowers`, `writing-skills`
- **Oficjalne dodatki Anthropic (`github.com/anthropics/skills`):** `canvas-design`, `webapp-testing`, `theme-factory`, `brand-guidelines`
- **Dokumenty i research:** `pdf`, `docx`, `pptx`, `xlsx`, `deep-research`, `skill-creator`

---

## 2. Standardy wypracowane przez powyższe skille (obowiązkowe przy zmianach)

### UI, motywy i mikro-detale (`frontend-design`, `emil-design-engineering`, `make-interfaces-feel-better`, `web-animation-design`)
- **Dwa motywy przez tokeny CSS:** domyślny ciemny **Midnight Manuscript** (`:root`) i jasny **Warm Vellum** (`[data-theme="light"]`). Nie wpisuj na sztywno ciemnych kolorów hex w `web/app.js` ani `web/styles.css` — używaj zmiennych CSS i `getCanvasPalette()` dla wykresów `<canvas>`.
- **Zero `transition: all`:** zawsze podawaj jawne właściwości (`background-color`, `border-color`, `color`, `transform`, `opacity`, `box-shadow`), easing `ease` (hover) lub `cubic-bezier(0.215, 0.61, 0.355, 1)` (enter/exit).
- **Ruch i dotyk:** utrzymuj blok `@media (prefers-reduced-motion: reduce)` dla każdej animacji/przejścia, osłaniaj efekty hover przez `@media (hover: hover) and (pointer: fine)` i zostawiaj `touch-action: manipulation` oraz dotykowy `:active` scale.
- **Brak skoków układu:** stały `font-weight: 600` na zakładkach/pigułkach (bez zmiany grubości po aktywacji), `font-variant-numeric: tabular-nums` dla liczb i tabel, `text-wrap: balance` na nagłówkach i `text-wrap: pretty` w akapitach.
- **Ikony:** używaj autorskich, czystych ikon SVG (nie wstawiaj surowych emoji OS jako ikon interfejsu).

### Dostępność, responsywność i bezpieczeństwo (`accessibility-review`, `responsive-layout`, `security-audit`)
- **WCAG 2.1 AA:** kontrast tekstu i osi wykresów `>= 4,5:1` w obu motywach, spójna hierarchia nagłówków (`h1 -> h2 -> h3`), `role="img"` + dwujęzyczny `aria-label` na każdym `<canvas>`, `role="status" aria-live="polite"` na powiadomieniach, focus trap w modalu i widoczny `:focus-visible`.
- **Responsywność:** `0 px` poziomego przewijania strony na `375 px`, `768 px` i `1440 px` (wszystkie 10 zakładek), margines boczny `>= 16 px` na mobile, `font-size: 16px` dla pól formularzy na mobile (brak auto-zoomu iOS), rozszerzone pola dotykowe `40–44 px` na małych przyciskach i checkboxach.
- **Dwujęzyczność (PL + EN):** każdy tekst w UI, `aria-label`, `title`, osiach wykresów i danych JSON (`author_en`, `era_en`, `authors_en`, `label_en`) musi mieć pełny odpowiednik PL i EN. Nigdy nie zagnieżdżaj dynamicznych elementów z `id` wewnątrz elementu z `data-i18n` (nadpisuje `textContent`); dla tekstów z formatowaniem używaj `data-i18n-html` wyłącznie ze statycznego słownika `I18N`.
- **Bezpieczeństwo:** escapuj wszystkie dane wstrzykiwane do HTML (`escapeHtml()`), utrzymuj `<meta http-equiv="Content-Security-Policy">` w `web/index.html`, `rel="noopener noreferrer"` na linkach zewnętrznych i `.env` w `.gitignore`.

### Uczciwość danych i backend (`scripts/`)
- Wszystkie liczby naukowe/statystyczne w UI muszą pochodzić bezpośrednio z wygenerowanych plików `web/data/*.json` — nigdy nie zmyślaj metryk ani nie ukrywaj ograniczeń metody (np. kontrola długości 340 tokenów, dokładny `sigma_ER` z SciPy, uczciwe werdykty `distinctive` / `debated` / `agrees` w Audycie Przekładów).
- Wszystkie 15 wydań w `web/data/bibles/*.json` muszą mieć dokładnie 66 ksiąg i 1 189 rozdziałów (w tym wyrównanie WLC dla Joela 2–3 i Malachiasza 4).
- Nie wprowadzaj zależności `npm` / `node_modules` bez wyraźnej zgody właściciela (frontend to czysty, bezbudowy vanilla HTML/CSS/JS).

---

## 3. Obowiązkowa weryfikacja przed commitem i pushem

Przed każdym commitem uruchom:

```powershell
node --check web/app.js
python scripts/audit_pipeline.py
```

Workflow CI (`.github/workflows/pages.yml`) uruchamia te same dwa kroki jako bramkę przed wdrożeniem na GitHub Pages. Przy zmianach UI zweryfikuj dodatkowo wyrenderowaną stronę w przeglądarce (`http://localhost:8765`) w obu motywach (Dark i Warm Vellum Light) na szerokościach `375 px`, `768 px` i `1440 px`.
