# Plantshop

A React app for browsing and managing a plant shop's inventory. The frontend connects to a json-server backend.

## Live Demo

- Frontend (Vercel): https://react-hooks-plantshop-cr-vite-sandy.vercel.app
- Backend (Render): https://react-hooks-plantshop-cr-vite.onrender.com/plants

![Plantshop screenshot](./screenshot.png)

## Features

- View all plants, loaded from the backend on page load
- Add a new plant with the form (saved to the backend)
- Mark a plant as sold out
- Search plants by name

## Installation

1. Clone the repo: `git clone https://github.com/fortunewabwile/react-hooks-plantshop-cr-vite.git`
2. Install dependencies: `npm install`
3. Start the backend: `npm run server`
4. In a second terminal, start the app: `npm run dev`
5. Run the tests: `npm run test`

## Usage

Open the local URL that Vite prints. Use the form to add a plant, click "In Stock" to mark a plant sold out, and type in the search bar to filter plants by name.

## Known Limitations

- The backend runs on Render's free plan, so it sleeps when idle and the first load can take up to a minute.
- Plants added on the live site are not permanent. The free server resets its data when it restarts.
- The sold out toggle is not saved, so a page refresh resets every plant to in stock.

## Built with

React, Vite, json-server, Vitest