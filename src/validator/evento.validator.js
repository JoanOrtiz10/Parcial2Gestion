import { checkSchema } from "express-validator";

export const eventoPost = checkSchema({
    deporte: {
        notEmpty: {
            errorMessage: "El deporte es requerido"
        },
        isLength: {
            options: { min: 2, max: 100 },
            errorMessage: "El deporte debe tener entre 2 y 100 caracteres"
        },
        trim: true
    },
    fecha: {
        notEmpty: {
            errorMessage: "La fecha es requerida"
        },
        isISO8601: {
            errorMessage: "La fecha debe tener un formato válido (ISO 8601, ej: 2027-11-02T19:30:00Z)"
        },
        custom: {
            options: (value) => {
                const today = new Date();
                const eventDate = new Date(value);
                if (eventDate <= today) {
                    throw new Error("La fecha del evento debe ser futura");
                }
                return true;
            }
        }
    },
    equipo_local: {
        optional: true,
        isLength: {
            options: { min: 2, max: 100 },
            errorMessage: "El equipo local debe tener entre 2 y 100 caracteres"
        },
        trim: true
    },
    equipo_visitante: {
        optional: true,
        isLength: {
            options: { min: 2, max: 100 },
            errorMessage: "El equipo visitante debe tener entre 2 y 100 caracteres"
        },
        trim: true
    },
    cuota_local: {
        notEmpty: {
            errorMessage: "La cuota local es requerida"
        },
        isFloat: {
            options: { min: 1.0 },
            errorMessage: "La cuota local debe ser un número >= 1.0"
        },
        toFloat: true
    },
    cuota_empate: {
        optional: { options: { nullable: true } },
        isFloat: {
            options: { min: 1.0 },
            errorMessage: "La cuota de empate debe ser un número >= 1.0"
        },
        toFloat: true
    },
    cuota_visitante: {
        notEmpty: {
            errorMessage: "La cuota visitante es requerida"
        },
        isFloat: {
            options: { min: 1.0 },
            errorMessage: "La cuota visitante debe ser un número >= 1.0"
        },
        toFloat: true
    }
}, ["body"]);

export const eventoUpdate = checkSchema({
    deporte: {
        optional: true,
        isLength: {
            options: { min: 2, max: 100 },
            errorMessage: "El deporte debe tener entre 2 y 100 caracteres"
        },
        trim: true
    },
    fecha: {
        optional: true,
        isISO8601: {
            errorMessage: "La fecha debe tener un formato válido (ISO 8601)"
        },
        custom: {
            options: (value) => {
                const today = new Date();
                const eventDate = new Date(value);
                if (eventDate <= today) {
                    throw new Error("La fecha del evento debe ser futura");
                }
                return true;
            }
        }
    },
    equipo_local: {
        optional: true,
        isLength: {
            options: { min: 2, max: 100 },
            errorMessage: "El equipo local debe tener entre 2 y 100 caracteres"
        },
        trim: true
    },
    equipo_visitante: {
        optional: true,
        isLength: {
            options: { min: 2, max: 100 },
            errorMessage: "El equipo visitante debe tener entre 2 y 100 caracteres"
        },
        trim: true
    },
    cuota_local: {
        optional: true,
        isFloat: {
            options: { min: 1.0 },
            errorMessage: "La cuota local debe ser un número >= 1.0"
        },
        toFloat: true
    },
    cuota_empate: {
        optional: { options: { nullable: true } },
        isFloat: {
            options: { min: 1.0 },
            errorMessage: "La cuota de empate debe ser un número >= 1.0"
        },
        toFloat: true
    },
    cuota_visitante: {
        optional: true,
        isFloat: {
            options: { min: 1.0 },
            errorMessage: "La cuota visitante debe ser un número >= 1.0"
        },
        toFloat: true
    }
}, ["body"]);

export const eventoActualizarCuota = checkSchema({
    id: {
        notEmpty: {
            errorMessage: "El ID del evento es requerido"
        },
        isMongoId: {
            errorMessage: "El ID debe ser un MongoDB ObjectId válido"
        }
    },
    cuota_visitante: {
        notEmpty: {
            errorMessage: "La cuota visitante es requerida"
        },
        isFloat: {
            options: { min: 1.0, max: 999.99 },
            errorMessage: "La cuota visitante debe ser un número entre 1.0 y 999.99"
        },
        toFloat: true
    }
}, ["body"]);

export default {
    eventoPost,
    eventoUpdate,
    eventoActualizarCuota
};
