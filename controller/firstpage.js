import fs from 'fs/promises';
import path from  'path';
import { fileURLToPath } from 'url';

const __filename= fileURLToPath(import.meta.url);
const __dirname=path.dirname(__filename);


export const getfirstpage= async(req,res)=>{
    res.render("firstpage");
}