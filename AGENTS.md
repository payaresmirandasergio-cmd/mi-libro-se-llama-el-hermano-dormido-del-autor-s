# Project Guidance

## User Preferences

- Colores cálidos sobre fondo blanco
- Letras grandes y fáciles de leer
- Que se vea bien en celular
- Fácil de usar para personas mayores
- Aplicación bonita y sencilla
- Textos de la app en español
- El juego debe tener botones grandes y colores alegres

## Accepted Requirements

- Tres secciones: Portada, Videos y Contacto
- Portada con foto del libro, título grande, autor Sergio Payares Miranda y botón «COMPRAR EN AMAZON» que lleva a Amazon
- Sección de videos de YouTube sobre el libro y mensajes de motivación
- Botón de WhatsApp para escribir al autor
- Botón para compartir la app
- Colores cálidos, fondo blanco, letras grandes y legibles, buen aspecto en celular y fácil de usar para personas mayores
- Juego «NO DESPIERTES AL HERMANO DORMIDO» con el hermano dormido en una banca de la iglesia
- Recoger tocando la Biblia, la ofrenda y el celular sin despertar al hermano
- Perder si se toca muy rápido o se hace ruido
- Ganar al recoger los tres objetos en silencio y pasar a un nivel más difícil
- Botones grandes y colores alegres
- Música suave y sonido chistoso de ronquidos
- Botón final «Compra mi libro EL HERMANO DORMIDO en Amazon»
- Fácil de jugar en celular

## Verified Commands

- **typecheck**: `pnpm typecheck`
- **fix**: `pnpm fix`
- **build**: `pnpm build`

## Learnings

- Author-configurable links live in src/frontend/src/lib/site-config.ts; empty AMAZON_URL, WHATSAPP_NUMBER and VIDEOS render friendly "pronto" notices instead of broken links.
- Biome rejects role="status" on a p element; the share confirmation uses an output element.
- Decorative animate-fade-up and animate-soft-pulse lack motion-reduce guards; add motion-safe: or motion-reduce:animate-none.
- The game lives in src/frontend/src/pages/JuegoSection.tsx with components under src/frontend/src/components/game (GameBoard, GameScene, GameHud, GameOverlay, game-logic.ts) and audio in src/frontend/src/hooks/use-game-audio.ts.
- Game audio is synthesized with the Web Audio API, so no audio asset files are needed; guard AudioContext creation in try/catch so muted or blocked audio never breaks the game.
- A full-screen tap-to-noise layer must be a real button behind the image with the image set to pointer-events-none, otherwise Biome useKeyWithClickEvents fails.
- The sleeping-brother illustration is at src/frontend/public/assets/images/hermano-dormido.jpg and is referenced from compiled JS.
- The reached level is kept in localStorage under LEVEL_STORAGE_KEY in components/game/game-logic.ts.
- AMAZON_URL in src/frontend/src/lib/site-config.ts is set to https://amzn.eu/d/0cdc4q97; AmazonButton in components/BookCover.tsx and GameOverlay in components/game/GameOverlay.tsx render real target=_blank anchors from it.
- A Tailwind animation with fill-mode 'both' ending on a transform leaves a persistent transform that displaces an inner link's hit area; use motion-safe:animate-* and avoid hover:-translate on anchors so clicks land on the link.
- The local e2e tester cannot observe a target=_blank navigation: the anchor focuses but no new tab opens, so Amazon-link flows stay unverified rather than failing as app bugs.
- WHATSAPP_NUMBER in src/frontend/src/lib/site-config.ts is set to 573207328858 (international format, no symbols); WhatsAppButton in components/ContactActions.tsx renders a real wa.me anchor when it is non-empty.
- The WhatsApp button label is «Escríbeme por WhatsApp» in both the active and disabled branches of WhatsAppButton.
- The app is a public landing page with no sign-in control; e2e flows for it must not start with a Sign in step.
