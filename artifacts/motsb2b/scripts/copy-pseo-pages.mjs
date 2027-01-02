import { readdirSync, readFileSync, writeFileSync, copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "vite";

const __dirname = dirname(fileURLToPath(import.meta.url));
const srcDir = join(__dirname, "..", "..", "..", "pseo-pages");
const destDir = join(__dirname, "..", "dist", "public");

if (!existsSync(srcDir)) {
  console.log("[copy-pseo-pages] no pseo-pages folder, skipping");
  process.exit(0);
}
if (!existsSync(destDir)) mkdirSync(destDir, { recursive: true });

// Standalone pages are static snapshots with no React. This entry swaps their
// dead header for the app's real Navbar and opens the app's real contact popup,
// without loading the whole app (which would render its own route over the page).
const ENTRY_ID = "virtual:standalone-header";
const ENTRY_CODE = `
import { createElement as h, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { Router } from "wouter";
import { ContactForm } from "@/components/ContactForm";
import { Navbar } from "@/components/layout/Navbar";
import { ContactModalProvider, useContactModal } from "@/hooks/useContactModal";

function Header() {
  const { openContactModal } = useContactModal();
  useEffect(() => {
    const button = [...document.querySelectorAll("footer button")].find((b) =>
      b.textContent.includes("Start a conversation"),
    );
    const open = () => openContactModal();
    button?.addEventListener("click", open);
    return () => button?.removeEventListener("click", open);
  }, [openContactModal]);
  return h(Navbar);
}

const oldNav = document.querySelector("nav.fixed");
const host = document.createElement("div");
oldNav.before(host);
// No client-side routes here, so every link must be a full page load.
const aroundNav = (_navigate, to) => window.location.assign(to);
flushSync(() =>
  createRoot(host).render(h(Router, { aroundNav }, h(ContactModalProvider, null, h(Header)))),
);
oldNav.remove();

// Opt-in per page: only pages with this placeholder get the inline contact form.
const formHost = document.querySelector("[data-contact-form]");
if (formHost) createRoot(formHost).render(h(ContactForm));
`;
const { output } = await build({
  configFile: join(__dirname, "..", "vite.config.ts"),
  logLevel: "warn",
  plugins: [
    {
      name: "standalone-header-entry",
      resolveId: (id) => (id === ENTRY_ID ? join(__dirname, "..", "src", "standalone-header.js") : null),
      load: (id) => (id.endsWith("standalone-header.js") ? ENTRY_CODE : null),
    },
  ],
  build: {
    emptyOutDir: false,
    copyPublicDir: false,
    rollupOptions: {
      input: ENTRY_ID,
      output: { format: "iife", entryFileNames: "assets/standalone-header-[hash].js" },
    },
  },
});
const scriptTag = `<script defer src="/${output[0].fileName}"></script>\n</body>`;

const files = readdirSync(srcDir).filter((f) => f.endsWith(".html"));
for (const f of files) {
  const html = readFileSync(join(srcDir, f), "utf8");
  if (!html.includes('<nav class="fixed') || !html.includes("</body>")) {
    throw new Error(`[copy-pseo-pages] ${f}: no header <nav> or </body> to attach the header script to`);
  }
  writeFileSync(join(destDir, f), html.replace("</body>", () => scriptTag));
}
console.log(`[copy-pseo-pages] copied ${files.length} pseo page(s) into dist/public`);

// Standalone pages can't know the hashed CSS name of each build, so publish
// this build's stylesheet under a stable name they link instead. Kept out of
// /assets/ so long-lived "immutable" caching on hashed assets can't pin it.
const indexHtml = readFileSync(join(destDir, "index.html"), "utf8");
const cssHref = indexHtml.match(/href="[^"]*?(assets\/index-[\w-]+\.css)"/)?.[1];
if (!cssHref) throw new Error("[copy-pseo-pages] no assets/index-*.css link in dist/public/index.html");
copyFileSync(join(destDir, cssHref), join(destDir, "pseo-site.css"));
console.log(`[copy-pseo-pages] ${cssHref} -> pseo-site.css`);
