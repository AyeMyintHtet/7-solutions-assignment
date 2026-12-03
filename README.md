# 7-solutions-assignment

## Run both projects locally

Use Node.js 24 or later and run these commands from the repository root:

```sh
npm ci
npm ci --prefix api
npm run dev
```

The terminal shows the frontend and API logs under `web` and `api`. Press `Ctrl+C` to stop both. To run one project from the repository root, use `npm run dev:web` or `npm run dev:api`.

## 1. Auto Move Todo List

The frontend uses React, TypeScript, and Vite.

Open the local URL printed by Vite. Select an item to move it to Fruit or Vegetable. It returns to the bottom of the list after five seconds, or immediately when selected again.

## 2. Create Data from API

The API uses Express and TypeScript modules. With Node.js 24 or later, run these commands from the repository root:

```sh
cd api
npm ci
npm start
```

Open `http://localhost:3000/departments` to see the JSON response. Each department includes male and female counts, the youngest and oldest ages, counts by hair color, and postal codes keyed by first name and last name with no space.

The API requests only the fields it uses from DummyJSON and summarizes all users in one pass.

Run `npm test` and `npm run typecheck` from the `api` directory.
