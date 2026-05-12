import { Router } from "express";
import Apuesta from "../controller/apuesta.controller.js";
import { apuestaPost, apuestaActualizarEstado } from "../validator/apuesta.validator.js";
import validate from "../middleware/validation.middleware.js";

const router = Router();

router.get("/", Apuesta.getApuesta);
router.post("/", validate(apuestaPost), Apuesta.postApuesta);
router.put("/", validate(apuestaActualizarEstado), Apuesta.putApuesta);

export default router;