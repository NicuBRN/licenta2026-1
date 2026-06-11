const Joi = require('joi');

/**
 * Schema de validare pentru profesor
 */
const professorSchema = Joi.object({
    firstName: Joi.string().trim().min(2).max(50).required()
        .messages({ 'string.empty': 'Prenumele nu poate fi gol' }),
    lastName: Joi.string().trim().min(2).max(50).required()
        .messages({ 'string.empty': 'Numele de familie nu poate fi gol' }),
    academicTitle: Joi.string().trim().min(2).max(50).required(),
    specialization: Joi.string().trim().min(5).max(100).required(),
    biography: Joi.string().trim().max(500).allow(''),
    profileImagePath: Joi.string().allow(''),
    isDean: Joi.boolean().default(false)
});

/**
 * Schema pentru contact form
 */
const contactSchema = Joi.object({
    name: Joi.string().trim().min(2).max(100).required(),
    email: Joi.string().email().required(),
    subject: Joi.string().trim().min(3).max(100).required(),
    message: Joi.string().trim().min(10).max(1000).required()
});

/**
 * Schema pentru login
 */
const loginSchema = Joi.object({
    password: Joi.string().min(8).required()
});

/**
 * Schema pentru chat
 */
const chatSchema = Joi.object({
    userMessage: Joi.string().trim().min(1).max(500).required()
});

/**
 * Helper function - valideaza și returneaza erori
 */
const validate = (data, schema) => {
    const { error, value } = schema.validate(data, {
        abortEarly: false,
        stripUnknown: true
    });

    if (error) {
        const messages = error.details.map(d => d.message);
        return { valid: false, messages };
    }

    return { valid: true, value };
};

module.exports = {
    professorSchema,
    contactSchema,
    loginSchema,
    chatSchema,
    validate
};
