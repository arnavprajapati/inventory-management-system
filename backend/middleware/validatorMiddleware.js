import { validationResult } from "express-validator";

export const validate = (req, res, next) => {
    try {
        const errors = validationResult(req);

        if (errors.isEmpty()) {
            return next();
        }

        const extractedErrors = errors.array().map((err) => ({
            field: err.path,
            message: err.msg,
        }));

        return res.status(422).json({
            success: false,
            message: "Received data is not valid",
            errors: extractedErrors,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Something went wrong while validating data",
            error: error.message,
        });
    }
};
