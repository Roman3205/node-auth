let express = require('express')
let cors = require('cors')
let app = express()
let cookieParser = require('cookie-parser')
let dotenv = require('dotenv')
let mongoose = require('mongoose')
dotenv.config()
let router = require('./router/router.js')
let errorMiddleWare = require('./middlewares/error-middleware.js')
let corsOptions = require('./config/cors-config.js')

app.use(express.json())
app.use(cookieParser())
app.use(cors(corsOptions))
app.use('/api', router)
app.use(errorMiddleWare)

const start = async () => {
    try {
        mongoose.connect(process.env.MONGO)
        app.listen(process.env.PORT, () => {
            console.log(`http://localhost:${process.env.PORT}`);
        })
    } catch (e) {
        console.log(e);
    }
}

start()