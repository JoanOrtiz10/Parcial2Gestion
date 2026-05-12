import { Router } from "express";
import Evento from "../controller/evento.controller.js";
import { eventoPost, eventoActualizarCuota } from "../validator/evento.validator.js";
import validate from "../middleware/validation.middleware.js";

const router = Router();

router.get("/", Evento.getEvento);
router.post("/", validate(eventoPost), Evento.postEvento);
router.put("/", validate(eventoActualizarCuota), Evento.putEvento);
router.delete("/", Evento.deleteEvento);

export default router;