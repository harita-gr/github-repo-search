# GitHub Repository Search App

A React + TypeScript application to search GitHub repositories with pagination and sorting.
Check out the live demo [here](https://github-repository-search-sort.netlify.app/).

## Features

- Search GitHub repositories by keyword.
- Pagination (10 results per page). Total Results limited to 1000 maximum.
- Sort by stars, forks or recently updated.
- Displays:
  - Repository details: Name, description, owner avatar
  - Meta information: Stars, forks, language, last updated
- URL parameters reflect query and page for sharable links
- Fully responsive and styled with CSS

## Tech Stack

- **Frontend:** React (Vite) + TypeScript + CSS
- **API & Data:** Fetch API – GitHub REST API integration
- **Code Quality & Formatting:** ESLint + Prettier
- **Deploy:** Netlify

## Installation

1. Clone the repository:

```
git clone https://github.com/harita-gr/github-repo-search.git
cd github-repo-search
```

2. Install dependencies:

```
npm install
```

3. Start the development server:

```
npm run dev
```

4. Open in browser: http://localhost:5173

## Scripts

- `npm run dev` – Start development server
- `npm run lint` – Check code quality and formatting
- `npm run format` – Run Prettier formatting manually
- `npm run build` - Compiles and bundles the app for production deployment.

## Project Structure

```
src/
├── components/       # UI components (RepoItem, RepoList, SearchBar, SortSelect, Pagination)
├── types/            # TypeScript type definitions
├── utils/            # Helper functions (e.g., date formatting)
├── constants/        # Constants like PER_PAGE, language colors
└── App.tsx           # Main app entry point
```

## Notes

- **Search result limit:** Limited to the first 1000 repositories to keep the results meaningful, since GitHub can return thousands of matches.

## Future Improvements

- Add caching to reduce repeated API requests
- Add dark/light theme toggle
- Add unit tests with React Testing Library
