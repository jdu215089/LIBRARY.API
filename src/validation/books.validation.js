import Joi from "joi"

const addBookSchema=Joi.object({
    title:Joi.string().min(2).max(120).required().messages({
        'string.min':'Title kamida 2ta harfdan iborat bolishi kerak',
        'string.max':'title maximum 120ta harfda iorat bolishi kerak',
        'any.required':'title kiritilishi shart'
    }),
    author:Joi.string().min(2).max(80).required().messages({
        'string.min':'author minimum 2ta harfdan iborat bolishi kerak',
        'string.max':'author maximum 80ta harfdan iborat bulishi kerak',
        'any.required':'author kiritilishi shart' 
    }),
    price:Joi.number().min(0).required().messages({
       'number.base': 'price son bolishi kerak',
       'number.min':'Price 0dan boshlanadi',
       'any.required':'Price kiritilishi majburiy'
    }),
    category_id:Joi.number().integer().required().messages({
        'number.integer':'category_id butun son bolishi kerak',
        'any.required':'category_id kiritilishi majburiy'
    })
})
export{addBookSchema}