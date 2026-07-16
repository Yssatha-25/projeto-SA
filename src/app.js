
import express from "express";
import restaurantesRoutes from "./routes/restaurantesRoutes.js";
import pontosTuristicosRoutes from "./routes/pontosTuristicosRoutes.js";
import eventosRoutes from "./routes/eventosRoutes.js";

const app = express(); 

app.use(express.json());
app.use(restaurantesRoutes);
app.use(pontosTuristicosRoutes);
app.use(eventosRoutes);

export default app;