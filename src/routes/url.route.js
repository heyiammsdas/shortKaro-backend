import express from "express" ;
import { shortenUrl , redirectUrl } from "../controllers/url.controller.js";
import { body } from "express-validator";


const router = express.Router() ;


router.post('/shorten' , 
    [
        body("originalUrl")
        .isURL()
        .withMessage("Invalid URL")
        .trim()
    ],
    shortenUrl
) ;

router.get('/:shortCode' , redirectUrl) ;

export default router ;

