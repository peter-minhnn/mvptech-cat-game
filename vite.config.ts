import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

export default defineConfig({
  plugins: [
    react(),
    {
      name: "preload-room",
      apply: "build",
      transformIndexHtml: {
        order: "post",
        handler(_, { bundle }) {
          // Start the required renderer with the shell, while keeping retry
          // handling in the entry point and the rest of the game lazy.
          return Object.keys(bundle ?? {})
            .filter((file) => /^assets\/(three|Game3D|Backdrop3D)-[^/]+\.js$/.test(file))
            .map((file) => ({
              tag: "link",
              attrs: { rel: "modulepreload", crossorigin: true, href: "./" + file },
            }))
        },
      },
    },
  ],
  base: "./",
  build: {
    // Keep the WebGL engine cached independently of model and gameplay edits.
    rolldownOptions: {
      output: { codeSplitting: { groups: [{ name: "three", test: /node_modules\/three\// }] } },
    },
    modulePreload: {
      // The single HTML entry is already running when a room opens a lazy panel.
      // A second modulepreload for it causes a redundant request on WebKit.
      resolveDependencies(_file, deps, { hostType }) {
        return hostType === "js" ? deps.filter((path) => !/^assets\/index-[^/]+\.js$/.test(path)) : deps
      },
    },
  },
})
