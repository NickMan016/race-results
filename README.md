# Race Results

**[Live demo → race-results.netlify.app](https://race-results.netlify.app/)**

*[Leer en español](#español)*

Race Results is a Formula 1 web app for following the current season and browsing any season back to 1950: the calendar, race and sprint results, qualifying, championship standings, and a page for each driver and team.

## Features

- **Season overview**: next race with its session times in your local time zone, or the season's champions once it is over.
- **Calendar**: every round of the season, with past races linking to their results.
- **Race results**: race, sprint and qualifying classifications, showing who finished, who retired, the laps down and the fastest lap.
- **Standings**: drivers' and constructors' championships for any season.
- **Drivers and teams**: lists by season and team, and a page for each one with their seasons, results, wins, podiums, poles, fastest laps and titles.
- **Light and dark themes**, remembered between visits.
- **Responsive** layout for desktop and mobile.

## Screenshots

| Home (light) | Home (dark) |
|---|---|
| ![Home page in the light theme](docs/screenshots/01-home-light.png) | ![Home page in the dark theme](docs/screenshots/01-home-dark.png) |
| **Race results** | **Driver** |
| ![Race page with the race and qualifying results](docs/screenshots/07-race-dark.png) | ![Driver page with the season's races](docs/screenshots/03-driver-light.png) |

| Mobile: home | Mobile: drivers | Mobile: menu |
|---|---|---|
| ![Home page on mobile](docs/screenshots/01-home-mobile.png) | ![Drivers list on mobile](docs/screenshots/02-drivers-mobile.png) | ![Side menu on mobile](docs/screenshots/00-menu-mobile.png) |

More screenshots of every page, in both themes and on mobile, are in [`docs/screenshots`](docs/screenshots).

## Tech stack

- **React 18** and **TypeScript**, built with **Vite**
- **Redux Toolkit** and **RTK Query** for state and data fetching, with **redux-persist**
- **Tailwind CSS** for styling, **Font Awesome** for icons
- Deployed on **Netlify**

## Data sources

- **[Jolpica F1 API](https://github.com/jolpica/jolpica-f1)**: results, calendars and standings. It is the community successor of the Ergast API, which shut down in 2024.
- **[Race Results Images API](https://github.com/NickMan016/race-results-app-images)**: my own Express API that serves the driver photos, team logos and circuit maps, stored in Cloudinary and Firebase.
- **[flagcdn](https://flagcdn.com/)**: country flags.

## Running it locally

Requires Node.js 20.19 or later.

```bash
git clone https://github.com/NickMan016/race-results.git
cd race-results
npm install
npm run dev
```

The app opens at `http://localhost:5173`. It needs no API keys: both APIs are public.

| Script | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Type-checks and builds for production into `dist/` |
| `npm run preview` | Serves the production build locally |

---

## Español

**[Ver demo → race-results.netlify.app](https://race-results.netlify.app/)**

Race Results es una aplicación web de Fórmula 1 para seguir la temporada actual y consultar cualquier temporada desde 1950: calendario, resultados de carrera y sprint, clasificación, campeonatos y una página para cada piloto y escudería.

### Funciones

- **Resumen de la temporada**: la próxima carrera con los horarios de cada sesión en tu zona horaria, o los campeones cuando la temporada termina.
- **Calendario**: todas las rondas, con enlace a los resultados de las carreras ya corridas.
- **Resultados**: carrera, sprint y clasificación, con quién terminó, quién abandonó, las vueltas perdidas y la vuelta rápida.
- **Campeonatos** de pilotos y constructores de cualquier temporada.
- **Pilotos y escuderías**: listas por temporada y equipo, y una página de cada uno con sus temporadas, resultados, victorias, podios, poles, vueltas rápidas y títulos.
- **Tema claro y oscuro**, que se recuerda entre visitas.
- **Diseño adaptable** a computadora y celular.

### Capturas

Las capturas de pantalla están [arriba](#screenshots), y todas las páginas en ambos temas y en celular están en [`docs/screenshots`](docs/screenshots).

### Tecnologías

React 18, TypeScript, Vite, Redux Toolkit con RTK Query y redux-persist, Tailwind CSS y Font Awesome. Desplegada en Netlify.

### Fuentes de datos

- **[Jolpica F1 API](https://github.com/jolpica/jolpica-f1)**: resultados, calendarios y campeonatos. Es la sucesora comunitaria de la API de Ergast, que cerró en 2024.
- **[Race Results Images API](https://github.com/NickMan016/race-results-app-images)**: mi propia API en Express que sirve las fotos de pilotos, los logos de escuderías y los mapas de circuitos, guardados en Cloudinary y Firebase.
- **[flagcdn](https://flagcdn.com/)**: banderas de los países.

### Correrlo en local

Necesitas Node.js 20.19 o más reciente.

```bash
git clone https://github.com/NickMan016/race-results.git
cd race-results
npm install
npm run dev
```

La app se abre en `http://localhost:5173`. No necesita llaves de API: las dos APIs son públicas.
