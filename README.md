# Adekvat Legal

A modern, high-performance legal consultancy website built with Next.js 16 and Tailwind CSS.

## Features

- **Responsive Design**: Fully responsive layout using Bento Grid architecture.
- **Performance**: Optimized with Next.js App Router, Server Components, and specific font loading strategies.
- **Styling**: Custom design implementation using Tailwind CSS v4.
- **Interactive**: Smooth entry animations and interactive UI elements.

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Fonts**: Inter & Playfair Display (via Google Fonts)

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Scripts

- `npm run dev`: Starts the development server.
- `npm run build`: Builds the application for production.
- `npm start`: Runs the built application in production mode.
- `npm run lint`: Runs the linter to check for code quality issues.

## Project Structure

- `app/`: Application routes and layouts (App Router).
- `components/`: Reusable UI components and sections.
  - `ui/`: Basic UI primitives (Buttons, Inputs).
  - `layout/`: Structural components (Header, Footer).
  - `sections/`: Page-specific sections (Hero, Services).
- `lib/`: Utility functions and helpers.
- `public/`: Static assets.

---
