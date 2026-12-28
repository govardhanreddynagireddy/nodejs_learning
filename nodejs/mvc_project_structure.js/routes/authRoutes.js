const express = require('express')
const authCont=require('../controllers/authControllers')
const router = express.Router()
router.post('/signup', authCont.signup)
router.post('/login', authCont.login)

module.exports = router