# test-open-inspect

A [Next.js](https://nextjs.org) project built with modern tooling and best practices for testing and code quality.

## Project Overview

This is a full-stack Next.js application bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app). It demonstrates a modern development setup using TypeScript, Tailwind CSS, and ESLint for a type-safe, well-styled, and linted codebase.

## Tech Stack

- **Framework**: Next.js 16.2.2
- **Language**: TypeScript 5
- **UI Framework**: React 19.2.4
- **Styling**: Tailwind CSS 4 with PostCSS
- **Linting**: ESLint 9 with Next.js configuration
- **Package Manager**: npm (npm 10+)

## Project Structure

```
src/
├── app/
│   ├── layout.tsx      # Root layout component
│   └── page.tsx        # Home page
```

The project uses Next.js App Router conventions with a minimal structure focused on clarity and scalability.

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm 10+ (or yarn/pnpm/bun)

### Installation

```bash
npm install
```

### Development Server

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

The page will auto-reload as you edit files in `src/app/`.

### Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Create an optimized production build
- `npm start` - Start the production server
- `npm run lint` - Run ESLint to check code quality

## Code Quality

This project includes ESLint configuration to maintain code quality standards. Run the linter with:

```bash
npm run lint
```

## Styling

The project uses Tailwind CSS 4 with PostCSS for utility-first CSS styling. Font optimization is handled automatically by Next.js using the Geist font family.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs) - comprehensive Next.js features and API reference
- [React Documentation](https://react.dev) - React fundamentals and hooks
- [Tailwind CSS](https://tailwindcss.com) - utility-first CSS framework
- [TypeScript](https://www.typescriptlang.org) - type safety for JavaScript

## Deployment

The easiest way to deploy is using the [Vercel Platform](https://vercel.com) (creators of Next.js):

```bash
npm run build
npm start
```

For detailed deployment instructions, see the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying).

## Contributing

Contributions are welcome! Please ensure:
- Code passes ESLint checks
- TypeScript compilation is successful
- Your changes follow the existing code style
