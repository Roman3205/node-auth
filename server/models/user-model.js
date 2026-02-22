let mongoose  = require('mongoose')
let UserSchema = new mongoose.Schema({
    email: {
        type: String,
        unique: true,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    isActivated: {
        default: false,
        type: Boolean
    },
    activationLink: {
        type: String
    }
})

module.exports = mongoose.model('User', UserSchema)