# GitHub API Autocomplete

A small vanilla JavaScript app that searches GitHub repositories as you type and lets you build a list of repositories you pick.

## Features

- Autocomplete dropdown with up to 5 repositories from the GitHub search API
- Debounced requests while typing, with a cache for repeated searches
- Add a repository by clicking it in the dropdown
- Added list shows name, owner, and star count, with a delete button for each item

## Getting started

```bash
npm install
npm start
```

The app opens at `http://localhost:9000`.

## Build

```bash
npm run build
```

The output goes to the `dist` folder.

## Notes

GitHub limits unauthenticated search requests to about 10 per minute. If you hit the limit, the app shows a message and you can try again after a minute.
