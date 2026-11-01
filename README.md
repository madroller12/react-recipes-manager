# React Recipes Manager

A Single Page Application (SPA) built with React, TypeScript, and Vite for managing and organizing culinary recipes. This project demonstrates component-driven architecture, global state management using React Context, client-side routing, and type-safe data modeling.

## Overview

The application provides a comprehensive dashboard for users to view, search, inspect, and add recipes. State persistence and asynchronous state updates are handled globally to ensure predictable data flow across pages without prop drilling.

## Key Features

- **Global State Management:** Centralized context using React Context API and custom hooks for handling recipes, loading indicators, and submission states.
- **Client-Side Routing:** Declarative navigation managed via React Router DOM for multi-view page handling (Catalog, Recipe Details, Add Form).
- **Asynchronous Flow Simulation:** Promise-based mock data handling with fallbacks for loading spinners and network status messaging.
- **Type Safety:** Comprehensive TypeScript definitions ensuring strict typing across models, props, and custom hooks.
- **Form Controls:** Controlled form components with state validation for dynamic recipe submission.

## Tech Stack

- **Core Framework:** React 18
- **Language:** TypeScript
- **Build Tool:** Vite
- **Routing:** React Router DOM
- **State Management:** React Context API & React Hooks (`useState`, `useEffect`, `useContext`)
- **Styling:** CSS3 with CSS Custom Properties (Variables)

## Project Structure

```text
├── public/                  # Static public assets
├── src/
│   ├── assets/              # Graphical assets and logos
│   ├── components/          # Reusable UI components (Layout, Cards)
│   ├── context/             # Global Context providers and hooks
│   ├── data/                # Initial mock dataset
│   ├── models/              # TypeScript interface and type definitions
│   ├── pages/               # Page-level components (Home, Detail, Add)
│   ├── styles/              # Global stylesheets and CSS variables
│   ├── App.tsx              # Root component with routing layout
│   └── main.tsx             # Application entry point
├── index.html               # Main HTML document
├── package.json             # Project dependencies and scripts
├── tsconfig.json            # TypeScript compiler configuration
└── vite.config.ts           # Vite build configuration
```

## Installation and Setup

1. Clone the repository:
```bash
git clone [https://github.com/madroller12/react-recipes-manager.git](https://github.com/madroller12/react-recipes-manager.git)
```

2. Navigate to the project directory:
```bash
cd react-recipes-manager
```

3. Install project dependencies:
```bash
npm install
```

4. Start the local development server:
```bash
npm run dev
```

## Production Build

To generate an optimized production build, run:
```bash
npm run build
```