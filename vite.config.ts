import { defineConfig as definirConfiguracao } from "vite";
import integrarReact from "@vitejs/plugin-react";

export default definirConfiguracao({
  base: "./",
  plugins: [integrarReact()],
});
