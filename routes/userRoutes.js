
const express = require('express')

const userController = require('../controllers/userController')
const {auth} = require('../middleware/auth')
//const { multer } = require('../middleware/multer')
const upload = require('../middleware/multer')
const router = express.Router()


    router.post('/register' ,upload.single('imagePath') , userController.register)
    // router.post("/register", upload.single("imagePath"), (req, res) => {
    //     console.log("reqq....",req.file); // If this is undefined, the names don't match
    // });

     router.post('/login' , userController.login )

     router.get('/getUserInfo' , auth , userController.getUserInfo)

     router.get('/userList' , auth , userController.userList)

     router.get('/doctorList' , auth , userController.doctorList)

     router.put('/updateUser/:ID' , auth , upload.single('imagePath') , userController.updateUser)

     router.delete('/delete/:ID' , auth , userController.deleteUser)


module.exports = router;