import { body } from 'express-validator';

const userRegisterValidator = () => {
    return [
        body("name")
            .trim()
            .notEmpty()
            .withMessage('Username is required')
            .isLength({ min: 3, max: 20 })
            .withMessage('Username must be between 3 and 20 characters long')
            .isAlphanumeric()
            .withMessage('Username must be alphanumeric'),

        body("email")
            .trim()
            .notEmpty()
            .withMessage('Email is required')
            .isLength({ min: 3 })
            .withMessage('Email must be at least 3 characters long')
            .isEmail()
            .withMessage('Invalid email address'),

        body("password")
            .trim()
            .notEmpty()
            .withMessage('Password is required')
            .isString()
            .withMessage("Password must be a string")
            .isLength({ min: 6 })
            .withMessage('Password must be at least 6 characters long'),

        body("address")
            .trim()
            .notEmpty()
            .withMessage("Address is required")
            .isLength({ min: 5, max: 100 })
            .withMessage("Address must be between 5 and 100 characters long"),
    ];
};

const userLoginValidator = () => {
    return [
        body("email")
            .trim()
            .notEmpty()
            .withMessage("Email is required")
            .isEmail()
            .withMessage("Email is invalid"),

        body("password")
            .trim()
            .notEmpty()
            .withMessage("Password is required"),
    ];
};

export { userRegisterValidator, userLoginValidator };
