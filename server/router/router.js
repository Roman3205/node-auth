let express = require('express')
let router = express.Router()
let {body} = require('express-validator')
let UserController = require('../controllers/user-controller');
let authMiddleWare = require('../middlewares/auth-middleware')

router.post('/registration', body('email').isEmail(), body('password').isLength({min: 5, max: 32}), UserController.registration)
router.post('/login', UserController.login)
router.post('/logout', UserController.logout)
router.get('/activate/:link', UserController.activate)
router.get('/users', authMiddleWare, UserController.users)
router.get('/refresh', UserController.refresh)

module.exports = router