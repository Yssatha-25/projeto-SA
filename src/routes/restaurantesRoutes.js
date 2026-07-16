import { Router } from "express";
import { listarRestaurantes, criarRestaurante, atualizarRestaurante, deletarRestaurante  } from "../controllers/restaurantesController.js";

const restaurantesRoutes = Router();

restaurantesRoutes.get("/restaurantes", listarRestaurantes);
restaurantesRoutes.get("/restaurantes", criarRestaurante);
restaurantesRoutes.get("/restaurantes/:id", atualizarRestaurante);
restaurantesRoutes.get("/restaurantes/:id", deletarRestaurante);

export default restaurantesRoutes;