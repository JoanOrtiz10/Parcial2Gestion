import { validationResult } from "express-validator";

export const validate = (validations) => async (req, res, next) => {
    // Si el body es un array (insertMany), omitir validación individual
    if (Array.isArray(req.body)) return next();

    await Promise.all(validations.map(validation => validation.run(req)));
    const errors = validationResult(req);
    

    if (!errors.isEmpty()) {
        return res.status(422).json({
            success: false,
            errors: errors.array()
        });
    }
    
    return next();
};

export default validate;