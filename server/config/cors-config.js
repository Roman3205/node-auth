let corsOptions = {
    origin: (origin, callback) => {
        if(process.env.CLIENT_URL.includes(origin) || !origin) {
            callback(null, true)
        } else {
            throw new Error('Not allowed by CORS')
        }
    },
    credentials: true
}

module.exports = corsOptions