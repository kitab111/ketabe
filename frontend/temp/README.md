# Temporary Mock Data (`frontend/temp/`)

This folder holds temporary mock books (`mock-books.ts`) used only as a fallback when the backend API is unreachable (for example, while testing on GitHub Pages before deploying the backend).

## How to remove once the backend is connected

1. Delete the `frontend/temp/` folder.
2. Remove the `mockBooks` import and fallback in `frontend/ts/controllers/book-catalog-controller.ts`.
3. Remove `"temp/**/*.ts"` from `frontend/tsconfig.json`.
