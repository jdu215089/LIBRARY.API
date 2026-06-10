import nodemailer from "nodemailer"

const transporter=nodemailer.createTransport({
    service:"gmail",
    auth:{
        user:process.env.EMAIL_NAME,
        pass:process.env.EMAIL_PASSWORD,
    }
})
const sendOtpEmail=async(toString,otp)=>{
    await transporter.sendMail({
        from:`"Auth Service"<${process.env.EMAIL_NAME}`,
        to,
        subject:"emil tasdiqlash kodi ",
        html:`
        <h2>Email tadiqlash</h2>
<p>sizning tasdiqlash kodingiz</p>
<h1>${otp}</h1>
<p>kod amal qilish muddati 5 daqiqa</p>`
    })
}
export{
    sendOtpEmail
}