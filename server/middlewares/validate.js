import { TError } from "../ErrorClass/TError.js";

export const validate = (schema) => {

    return (req, res, next) => {

        const { error, value } = schema.validate(req.body, {

            abortEarly: false,//if we set abortEarly to true server will stop validation as soon as the error is found i.e it wont say what things are wrong at once instead it will first check all the input fields and then return the error
            stripUnknown: true,//Joi removes all the unknown fields from the req.body not present in the schema

        });

        if (error) {

            const message = error.details
                .map(err => err.message)
                .join(", ");

            return next(new TError(400, message));
        }

        req.body = value;

        next();

    };

};