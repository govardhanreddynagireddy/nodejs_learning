const mangoose = require('mongoose')
const signUpSchema = new mangoose.Schema({
    username:{
        type: String,
        required: true,
    },
    password:{
        type: String,
        required: true,
    }
})
const User = mangoose.model('User',signUpSchema)

module.exports = User
