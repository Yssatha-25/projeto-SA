import { Router } from "express";
import { listarPontosTuristicos, criarPontoTuristico, atualizarPontoTuristico, deletarPontoTuristico  } from "../controllers/pontosTuristicosController.js";

const pontosTuristicosRoutes = Router();

pontosTuristicosRoutes.get("/pontosTuristicos", listarPontosTuristicos);
pontosTuristicosRoutes.get("/pontosTuristicos", criarPontoTuristico);
pontosTuristicosRoutes.get("/pontosTuristicos/:id", atualizarPontoTuristico);
pontosTuristicosRoutes.get("/pontosTuristicos/:id", deletarPontoTuristico);

export default pontosTuristicosRoutes;