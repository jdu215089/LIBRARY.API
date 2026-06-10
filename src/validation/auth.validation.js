import Joi from "joi"
const registerSchema =Joi.object({
    username:Joi.string().min(5).max(30).required().messages({
        'string.min':'Username kamida 5ta harfdan iborat bolsin',
        'string.max':'username maximum 30ta belgidan iborat bolishi kerak',
        'any.required':'username kiritilishi majburiy'
    }),
    email: Joi.string().email().required().messages({
        'string.email': 'Email formati notogri',
        'any.required': 'Email kiritilishi majburiy'
    }),
    password: Joi.string().min(6).required().messages({
        'string.min': 'Parol kamida 6 ta belgi bolishi kerak',
        'any.required': 'Parol kiritilishi majburiy'
    })
})
const loginSchema=Joi.object({
    email:Joi.string().email().required().messages({
        'string.email':'Emil formati notugri',
        'any.required':'email kiritilishi majburiy'
    }),
     password: Joi.string().required().messages({
        'any.required': 'Parol kiritilishi majburiy'
    })
})
const verifyOtpSchema=Joi.object({
    email:Joi.string().email().required().messages({
        'string.email':'Email formatdabolishi kerak',
        'any.required':'Email kiritishi shart'
    }),
    otp:Joi.string().length(6).pattern(/^\d+$/).required().messages({
        'string.length':'Otp 6ta belgidan iborat',
        'string.pattern.base':'OTP faqat raqamlardan iborat',
        'any.required':'OTP kiritilishi kerak'
    })
})
const resendOtpSchema=Joi.object({
    email:Joi.string().email().required().messages({
        'string.email':'email formati notugri',
        'any.required':'Email kiritishi shart'
    })
})

export { registerSchema, loginSchema,verifyOtpSchema,resendOtpSchema }