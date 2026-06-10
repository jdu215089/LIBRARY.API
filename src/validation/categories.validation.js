import Joi from "joi";

const addCategriesSchema=Joi.object({
    name:Joi.string().min(2).max(80).required().messages({
        'string.min':'name minimum 2ta bulishi kerak',
        'string.max':'maximum 80ta harf',
        'any.required':'name kiritilishi majburiy'
    })
})
export { addCategriesSchema }