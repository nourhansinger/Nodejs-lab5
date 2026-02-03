import Joi from 'joi';

const commentValidation = Joi.object({
    content: Joi.string()
        .min(2)
        .max(500)
        .required()
        .messages({
            'string.empty': 'Comment content cannot be empty',
            'string.min': 'Comment must be at least 2 characters long',
            'string.max': 'Comment is too long (max 500 characters)',
            'any.required': 'Content is a required field'
        }),

    userId: Joi.string()
        .hex()
        .length(24)
        .required()
        .messages({
            'string.length': 'Invalid userId format',
            'any.required': 'userId is required to identify the author'
        }),

    postId: Joi.string()
        .hex()
        .length(24)
        .required()
        .messages({
            'string.length': 'Invalid postId format',
            'any.required': 'postId is required to link the comment to a post'
        })
});

export default commentValidation;