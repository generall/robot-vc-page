# Robot Lab VC Landing page

This repository contains source code for the Robot Lab VC landing page.
Landing page is a static website built with minimal dependencies, no backend, no database, just HTML, CSS, and JavaScript.

## Setup

Install dependencies:
```bash
npm install
```

## Development

Start the development server:
```bash
npm run dev
```

## Build

Build the project into static minimized files in the `public` folder:
```bash
npm run build
```

## Deployment

The project is configured for Netlify deployment. The `netlify.toml` file specifies:
- Build command: `npm run build`
- Publish directory: `public`

Simply connect your repository to Netlify and it will automatically build and deploy.