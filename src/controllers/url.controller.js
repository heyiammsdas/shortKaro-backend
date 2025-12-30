import {nanoid} from "nanoid" ;
import Url from "../models/url.js";
import { validationResult } from "express-validator" ;



export const shortenUrl = async (req , res) => {
    const errors = validationResult(req) ;
    if(!errors.isEmpty()) {
        res.send("Error occured in the shortenUrl") ;
    }
    const { originalUrl } = req.body ;
    const baseUrl = process.env.BASE_URL;

    try {
        let url = await Url.findOne({ originalUrl }) ;
        if(url){
            res.json({ shortUrl : `${baseUrl}/${url.shortCode}`})
        }

        const shortCode = nanoid(6) ;
        url = new Url( {
            originalUrl,
            shortCode
        }) ;

        await url.save() ;
        res.json({shortUrl : `${baseUrl}/${url.shortCode}`}) ;

    }
    catch(error) {
        console.error(error) ;
        res.status(500).send("Server error") ;
    }


}

export const redirectUrl = async (req , res) => {

    try {   

      const { shortCode } = req.params ;
      const url = await Url.findOne({ shortCode }) ;

      if(!url) {
        res.status(404).json({ message: "url not found"}) ;
      }

      await url.save() ;

      return res.redirect(url.originalUrl) ;



    }
    catch(error) {
        console.error(error) ;
        res.status(500).json({ msg: "Server error"})
    }



}
