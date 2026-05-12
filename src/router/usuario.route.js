import { Router } from "express";
import Usuario from "../controller/usuario.controller.js";
import { usuarioPost, usuarioActualizarSaldo, usuarioEliminar } from "../validator/usuario.validator.js";
import validate from "../middleware/validation.middleware.js";

const router = Router();

router.get("/", Usuario.getUsuario);
router.post("/", validate(usuarioPost), Usuario.postUsuario);
router.put("/", validate(usuarioActualizarSaldo), Usuario.putUsuario);
router.delete("/", validate(usuarioEliminar), Usuario.deleteUsuario);

export default router;