import { checkSchema } from "express-validator";

export const apuestaPost = checkSchema({
    usuario: {
        notEmpty: {
            errorMessage: "El ID del usuario es requerido"
        },
        isMongoId: {
            errorMessage: "El ID del usuario no es un ObjectId válido"
        }
    },
    evento: {
        notEmpty: {
            errorMessage: "El ID del evento es requerido"
        },
        isMongoId: {
            errorMessage: "El ID del evento no es un ObjectId válido"
        }
    },
    monto_apostado: {
        notEmpty: {
            errorMessage: "El monto apostado es requerido"
        },
        isFloat: {
            options: { min: 0.01 },
            errorMessage: "El monto apostado debe ser un número positivo"
        },
        toFloat: true
    },
    tipo_apuesta: {
        notEmpty: {
            errorMessage: "El tipo de apuesta es requerido"
        },
        isIn: {
            options: [['local', 'visitante', 'empate']],
            errorMessage: "El tipo de apuesta debe ser 'local', 'visitante' o 'empate'"
        },
        trim: true
    },
    cuota_aplicada: {
        notEmpty: {
            errorMessage: "La cuota aplicada es requerida"
        },
        isFloat: {
            options: { min: 1.0 },
            errorMessage: "La cuota aplicada debe ser mayor o igual a 1.0"
        },
        toFloat: true
    },
    posible_ganancia: {
        notEmpty: {
            errorMessage: "La posible ganancia es requerida"
        },
        isFloat: {
            options: { min: 0 },
            errorMessage: "La posible ganancia debe ser un número positivo"
        },
        toFloat: true
    },
    estado: {
        optional: true,
        isIn: {
            options: [['en curso', 'ganada', 'perdida', 'cancelada']],
            errorMessage: "El estado debe ser 'en curso', 'ganada', 'perdida' o 'cancelada'"
        }
    }
}, ["body"]);

export const apuestaUpdate = checkSchema({
    monto_apostado: {
        optional: true,
        isFloat: {
            options: { min: 0.01 },
            errorMessage: "El monto apostado debe ser un número positivo"
        },
        toFloat: true
    },
    tipo_apuesta: {
        optional: true,
        isIn: {
            options: [['local', 'visitante', 'empate']],
            errorMessage: "El tipo de apuesta debe ser 'local', 'visitante' o 'empate'"
        },
        trim: true
    },
    cuota_aplicada: {
        optional: true,
        isFloat: {
            options: { min: 1.0 },
            errorMessage: "La cuota aplicada debe ser mayor o igual a 1.0"
        },
        toFloat: true
    },
    estado: {
        optional: true,
        isIn: {
            options: [['en curso', 'ganada', 'perdida', 'cancelada']],
            errorMessage: "El estado debe ser 'en curso', 'ganada', 'perdida' o 'cancelada'"
        }
    }
}, ["body"]);

export const apuestaActualizarEstado = checkSchema({
    id: {
        notEmpty: {
            errorMessage: "El ID de la apuesta es requerido"
        },
        isMongoId: {
            errorMessage: "El ID debe ser un MongoDB ObjectId válido"
        }
    },
    estado: {
        notEmpty: {
            errorMessage: "El estado es requerido"
        },
        isIn: {
            options: [['ganada', 'perdida']],
            errorMessage: "El estado debe ser 'ganada' o 'perdida'"
        },
        trim: true
    }
}, ["body"]);

export default {
    apuestaPost,
    apuestaUpdate,
    apuestaActualizarEstado
};
