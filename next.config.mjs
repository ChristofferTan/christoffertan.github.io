import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";

/**
 * Static export for GitHub Pages (served at the domain root, so no basePath).
 * The Pages workflow no longer auto-injects config; this file is the single source of truth.
 *
 * `npm run dev` keeps its working files in .next-dev, separate from `npm run build` (.next),
 * so building while the dev server is running can't break the dev server.
 */
export default function config(phase) {
  /** @type {import('next').NextConfig} */
  return {
    output: "export",
    trailingSlash: true,
    images: { unoptimized: true },
    reactStrictMode: true,
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
  };
}
