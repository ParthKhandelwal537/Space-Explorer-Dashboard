# 🌌 CosmosView — NASA Space Explorer

A premium React application that lets you explore NASA's universe of imagery — from the daily Astronomy Picture of the Day (APOD) to thousands of Mars Rover photos. Built as a recruitment task showcasing advanced frontend engineering patterns.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white)

---

## ✨ Features

### 🔭 Astronomy Picture of the Day (APOD)
- Displays NASA's daily featured image/video with title, date, copyright, and explanation
- Interactive date picker to browse the APOD archive (back to June 16, 1995)
- Full-screen lightbox with zoom controls and keyboard navigation (ESC to close)
- Expandable explanation accordion with smooth CSS transitions

### 🚀 Mars Rover Photo Gallery
- **Virtualized rendering** via `react-virtuoso` (VirtuosoGrid) — only visible items are in the DOM, ensuring smooth scrolling with hundreds of photos
- **Infinite scroll** — automatically fetches the next page of NASA API data as the user scrolls to the bottom
- **URL state synchronization** — all filters (rover, camera, sol, earth date) are synced to the browser URL as query parameters (e.g., `?rover=curiosity&camera=FHAZ&sol=1000`). The filtered view survives a hard page refresh and is fully shareable
- **Advanced filters**: Rover name (Curiosity, Opportunity, Spirit, Perseverance), Camera type (10 cameras), Sol (Martian day), and Earth date
- **Mock data fallback** — gracefully falls back to curated space imagery when the NASA API is offline or rate-limited

### ❤️ Drag-and-Drop Favorites
- **Drag photos** from the Mars Rover gallery to the "Drop here" zone in the navbar to save them
- **Click the heart icon** on any photo card as an alternative way to favorite
- **Reorder favorites** via drag-and-drop on the Favorites page (powered by `@dnd-kit/sortable`)
- **Persistent storage** — favorites are saved to `localStorage` and survive page refreshes

### 🎨 Production-Grade UI
- **Dark/Light mode** toggle with smooth transitions, persisted to `localStorage`
- **Glassmorphism design** with backdrop blur, gradient text, and animated star field background
- **Professional skeleton loaders** matching the exact card layout while data is fetching
- **Error boundaries** (`react-error-boundary`) with friendly error cards and retry buttons
- **Responsive design** — fully responsive grid layouts from mobile to desktop
- **Premium Tailwind CSS** — custom color palette (cosmos, nebula, stardust), custom animations (fade-up, shimmer, twinkle, float), and glassmorphism utilities

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **React 19** | UI framework with hooks and functional components |
| **Vite 8** | Build tool and dev server with HMR |
| **Tailwind CSS 3.4** | Utility-first CSS with custom design tokens |
| **React Router DOM 7** | Client-side routing with URL search params |
| **react-virtuoso** | Virtualized grid rendering for the photo gallery |
| **@dnd-kit/core + sortable** | Drag-and-drop for favorites (drag-to-save + reorder) |
| **react-error-boundary** | Declarative error boundaries with fallback UI |
| **react-window** | Additional virtualization library (available) |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18.x
- **npm** ≥ 9.x (or yarn/pnpm)

### Installation

```bash
# Clone the repository
git clone https://github.com/<your-username>/cosmos-view.git
cd cosmos-view

# Install dependencies
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```bash
cp .env.example .env
```

Then add your NASA API key:

```env
VITE_NASA_API_KEY=your_nasa_api_key_here
```

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_NASA_API_KEY` | No* | Your NASA API key from [api.nasa.gov](https://api.nasa.gov/) |

> **\*Note:** If no API key is provided, the app falls back to `DEMO_KEY` (rate-limited to 30 requests/hour per IP). For development, `DEMO_KEY` works fine. For production, get a free key at [api.nasa.gov](https://api.nasa.gov/) — it takes 10 seconds.

### Running the App

```bash
# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173/`

### Building for Production

```bash
# Create optimized production build
npm run build

# Preview the production build locally
npm run preview
```

### Linting

```bash
npm run lint
```

---

## 📁 Project Structure

```
src/
├── main.jsx                    # App entry point (BrowserRouter, providers)
├── App.jsx                     # Root layout: navbar, routes, DnD context, theme
├── index.css                   # Global styles: Tailwind directives, design system
├── App.css                     # Legacy styles (unused, kept for reference)
│
├── pages/
│   ├── ApodPage.jsx            # APOD hero section + content layout
│   ├── MarsRoverPage.jsx       # Virtualized gallery with filters + infinite scroll
│   └── FavoritesPage.jsx       # Sortable favorites grid with DnD reordering
│
├── components/
│   ├── ApodCard.jsx            # APOD image/video card with metadata + explanation
│   ├── RoverPhotoCard.jsx      # Mars photo card (draggable, favoritable)
│   ├── Lightbox.jsx            # Full-screen image viewer with zoom
│   ├── FavoriteDropZone.jsx    # Navbar drop target for drag-to-save
│   ├── ErrorCard.jsx           # Error state with retry button
│   ├── SkeletonLoader.jsx      # APOD page skeleton
│   ├── GallerySkeletonGrid.jsx # Mars gallery skeleton grid
│   └── StarField.jsx           # Animated star background (dark mode)
│
├── hooks/
│   ├── useApod.js              # APOD API hook with caching
│   └── useMarsRovers.js        # Mars Rover API hook with caching, pagination, mock fallback
│
└── context/
    ├── ThemeContext.jsx         # Dark/light mode state + localStorage persistence
    └── FavoritesContext.jsx     # Favorites CRUD + reorder + localStorage persistence
```

---

## 🔑 API Endpoints Used

| Endpoint | Description |
|----------|-------------|
| `GET https://api.nasa.gov/planetary/apod` | Astronomy Picture of the Day |
| `GET https://api.nasa.gov/mars-photos/api/v1/rovers/{rover}/photos` | Mars Rover Photos |

Both endpoints require an `api_key` query parameter.

---

## 🏗️ Architecture & Design Decisions

### Virtualized Rendering
The Mars Rover gallery uses `react-virtuoso`'s `VirtuosoGrid` component to render only the visible items in the viewport. This keeps the DOM lightweight even with hundreds of photos loaded via infinite scroll.

### URL State Synchronization
Filter state is managed entirely through `useSearchParams()` from React Router. This means:
- Changing a filter updates the URL instantly
- Refreshing the page restores the exact filtered view
- URLs are shareable — paste `?rover=opportunity&camera=NAVCAM&sol=500` and it loads that exact view

### Drag-and-Drop Architecture
Two separate DnD contexts are used:
1. **App-level `DndContext`** — handles dragging photos from the gallery to the navbar's "Drop here" zone
2. **Favorites-page `DndContext`** with `SortableContext` — handles reordering within the favorites grid

### Mock Data Fallback
When the NASA Mars API returns errors (404, 503, network failure), the hook transparently falls back to curated Unsplash space imagery with realistic mock metadata. This ensures the app always has something to display.

### Theme System
The dark/light mode uses Tailwind's `class` strategy (`darkMode: 'class'`). A `ThemeProvider` context manages the state and toggles the `dark` class on `<html>`. The preference is persisted to `localStorage`.

---

## 📝 Development Assumptions

1. **NASA API availability** — The Mars Rover API may be intermittently offline; mock fallback data is provided for resilience
2. **Browser support** — Targets modern browsers with support for CSS `backdrop-filter`, CSS Grid, and ES2020+
3. **Image loading** — All NASA images are loaded lazily with `loading="lazy"` and skeleton placeholders
4. **localStorage** — Used for theme preference and favorites persistence; no backend required
5. **No authentication** — The app is fully client-side with no user accounts
6. **API rate limits** — `DEMO_KEY` is limited to 30 req/hr; a personal key allows 1,000 req/hr

---

## 📄 License

This project was built as a recruitment task and is provided as-is for evaluation purposes.
