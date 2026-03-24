import express from 'express';
import { userLogin, userSignup } from '../controller';

const router = express.Router(); // router interface

router.get('/login',userLogin);
router.get('/signup',userSignup);


export default router;
