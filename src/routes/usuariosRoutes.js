import { Router } from "express";
import { listarUsuarios, criarUsuario, atualizarUsuario, deletarUsuario  } from "../controllers/UsuariosController.js";

const UsuariosRoutes = Router();

UsuariosRoutes.get("/Usuarios", listarUsuarios);
UsuariosRoutes.get("/Usuarios", criarUsuario);
UsuariosRoutes.get("/Usuarios/:id", atualizarUsuario);
UsuariosRoutes.get("/Usuarios/:id", deletarUsuario);

export default UsuariosRoutes;