import { StrictMode as ModoEstrito } from "react";
import { createRoot as criarRaiz } from "react-dom/client";
import Dashboard from "./pages/Dashboard";

const elementoRaiz = document.getElementById("raiz");
if (!elementoRaiz) throw new Error("Elemento raiz não encontrado.");

criarRaiz(elementoRaiz).render(
  <ModoEstrito>
    <Dashboard />
  </ModoEstrito>
);
