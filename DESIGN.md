# Design Brief

## Direction

Warm Church Morning — a cozy, cheerful author page whose new game turns the site into a playful "don't wake the brother" challenge, still built on the same dignified cream-and-terracotta book aesthetic.

## Tone

Friendly storybook warmth: big rounded shapes, sunny amber and terracotta, soft lavender "sleep" accents pulled straight from the illustration's snore puffs — joyful and easy, never childish or garish.

## Differentiation

The game screen is the illustrated church pew itself: the sleeping brother's floating "Z" clouds, glowing tappable objects, and oversized pill buttons make it feel like touching a picture book page, not a generic mobile game.

## Color Palette

| Token      | OKLCH           | Role                                       |
| ---------- | --------------- | ------------------------------------------ |
| background | 0.985 0.006 85  | warm white page surface                    |
| foreground | 0.24 0.035 48   | espresso body text, high contrast          |
| card       | 0.998 0.003 90  | near-white cards, game HUD panels          |
| primary    | 0.53 0.145 42   | terracotta CTA, restart button, brand      |
| accent     | 0.8 0.135 72    | amber highlights, win CTA, object halos    |
| success    | 0.62 0.15 148   | collected-item green, "¡Ganaste!" states   |
| sleep      | 0.82 0.09 300   | lavender snore clouds, sleepy accents      |
| muted      | 0.955 0.022 84  | cream section bands and soft dividers      |

## Typography

- Display: Fraunces — game title, "¡Ganaste!", "¡Lo despertaste!", section headings
- Body: Figtree — buttons, labels, progress text, nav, paragraphs
- Scale: game title `text-3xl sm:text-4xl font-semibold tracking-tight`, HUD label `text-lg font-bold`, progress `text-xl sm:text-2xl font-bold`, body `text-lg md:text-xl leading-relaxed`

## Elevation & Depth

Flat warm surfaces with soft warm-tinted shadows (`shadow-subtle`, `shadow-elevated`, `shadow-book-cover`); game objects use `shadow-tappable` (a chunky bottom lip) so they read as pressable toys.

## Structural Zones

| Zone    | Background             | Border            | Notes                                        |
| ------- | ---------------------- | ----------------- | -------------------------------------------- |
| Header  | `bg-card/95` + backdrop blur | `border-b border-border` | fixed pill nav, active item amber-tinted |
| Content | `bg-background` / `bg-muted/50` alternating | —        | Portada white, Juego cream, Videos cream, Contacto white |
| Footer  | `bg-muted/60`          | `border-t border-border` | small centered copyright, muted text   |

## Spacing & Rhythm

Sections use `py-16 md:py-24` with `max-w-3xl` centered columns; the game is a `max-w-md` portrait column with `space-y-4` HUD stacks and `gap-4` between objects; touch targets never below 56px tall.

## Component Patterns

- Buttons: full-width on mobile, `rounded-full`, min height 56–64px, terracotta primary with white text, amber for win/next-level, hover lift + `shadow-elevated`, visible amber focus ring
- Game objects: `rounded-3xl` cards with `object-halo` ring + `shadow-tappable`, label pill underneath, `animate-collect-pop` on pickup
- Cards / HUD: `rounded-2xl`/`rounded-3xl`, `bg-card`, `shadow-subtle`; progress pill uses three dots (success filled / muted outline)
- Badges: pill `rounded-full`, `bg-secondary text-secondary-foreground`, level chip amber

## Motion

- Entrance: `animate-fade-up` staggered on hero and game intro, 0.6s cubic-bezier ease
- Game feedback: `animate-collect-pop` on pickup, `animate-shake-wake` on loss, `animate-win-rise` on win banner
- Decorative: `animate-float-sleep` on the "Z" clouds only; all decorative loops need `motion-reduce:animate-none`; no bouncy distraction elsewhere

## Constraints

- Spanish-only interface copy; large 18px+ body text and 56px+ touch targets for older readers
- White/cream backgrounds with terracotta, amber, success-green and lavender accents only; no dark default theme in UI
- Game must occupy a vertical phone viewport with big, well-separated tappable objects; no leaderboard and no extra items/surprises (out of scope)
- No real external links; placeholders must be clearly labeled "pronto"

## Signature Detail

The illustrated church pew with glowing, labeled objects and drifting lavender "Z" clouds — the emotional anchor that makes the game feel like a warm storybook page come alive.
