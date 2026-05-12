import { Router } from "express";
import ApuestaRoute from "./apuesta.route.js";
import UsuarioRoute from "./usuario.route.js";
import EventoRoute from "./evento.route.js";
const router = Router();

router.use('/apuesta', ApuestaRoute);
router.use('/usuario', UsuarioRoute);
router.use('/evento', EventoRoute);

export default router;