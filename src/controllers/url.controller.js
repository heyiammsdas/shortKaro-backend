import {nanoid} from "nanoid" ;
import Url from "../models/url.js";
import { validationResult } from "express-validator" ;



export const shortenUrl = async (req , res) => {
    const errors = validationResult(req) ;
    if(!errors.isEmpty()) {
       return res.send("Error occured in the shortenUrl") ;
    }
    const { originalUrl } = req.body ;
    const baseUrl = process.env.BASE_URL;

    try {
        let url = await Url.findOne({ originalUrl }) ;
        if(url){
            return res.json({ shortUrl : `${baseUrl}/${url.shortCode}`})
        }

        const shortCode = nanoid(6) ;
        url = new Url( {
            originalUrl,
            shortCode
        }) ;

        await url.save() ;
        return res.json({shortUrl : `${baseUrl}/${url.shortCode}`}) ;

    }
    catch(error) {
        console.error(error) ;
       return res.status(500).send("Server error") ;
    }


}

export const redirectUrl = async (req , res) => {

    try {   

      const { shortCode } = req.params ;
      const url = await Url.findOne({ shortCode }) ;

      if(!url) {
        return res.status(404).json({ message: "url not found"}) ;
      }

      await url.save() ;

      return res.redirect(url.originalUrl) ;



    }
    catch(error) {
       console.error(error) ;
       if (!res.headersSent) {
            return res.status(500).json({ message: "Server error" });
       }
    }



}
