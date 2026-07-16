import { Router } from "express";

import {
  listarEventos,
  criarEvento,
  atualizarEvento,
  deletarEvento
} from "../controllers/eventosController.js";

const eventosRoutes = Router();

eventosRoutes.get("/eventos", listarEventos);
eventosRoutes.post("/eventos", criarEvento);
eventosRoutes.put("/eventos/:id", atualizarEvento);
eventosRoutes.delete("/eventos/:id", deletarEvento);

export default eventosRoutes;