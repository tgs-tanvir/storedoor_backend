const express=require('express');
const LC=require('../controller/LoginController');

const router = express.Router();

router.post('/insert',LC.registeruser);
router.post('/login',LC.loginuser);



 
module.exports=router;