let nodemailer = require('nodemailer')

class MailService {
    constructor() {
        this.transporter = nodemailer.createTransport({
            host: 'smtp.yandex.ru',
            port: 465,
            secure: true,
            auth: {
                user: process.env.YANDEX_MAIL,
                pass: process.env.YANDEX_PASSWORD
            }
        })
    }
    async sendActivationMail(to, link) {
        await this.transporter.sendMail({
            from: process.env.YANDEX_MAIL,
            to: to,
            subject: 'Активация аккаунта на ' + process.env.URL,
            html: `
                <div>
                    <h2>Для активации перейдите по ссылке</h2>
                    <h3><a href="${link}">${link}</a></h3>
                </div>
            `
        })
    }
}

module.exports = new MailService()