import Joi from 'joi';

const postValidation = Joi.object({
    title: Joi.string()
        .min(3)
        .max(100)
        .required()
        .messages({
            'string.empty': 'Title is required and cannot be empty',
            'string.min': 'Title must be at least 3 characters long',
            'any.required': 'Title is a required field'
        }),

    content: Joi.string()
        .min(10)
        .required()
        .messages({
            'string.empty': 'Post content is required',
            'string.min': 'Content must be at least 10 characters long',
            'any.required': 'Content is a required field'
        }),

    userId: Joi.string()
        .hex()
        .length(24)
        .required()
        .messages({
            'string.length': 'Invalid userId format (must be 24 hex characters)',
            'any.required': 'userId is required to link the post to a user'
        })
});

export default postValidation;
