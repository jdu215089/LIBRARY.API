import express from 'express'
import { config } from 'dotenv'
import  router  from './routes/index.routes.js'
import {pool} from './config/db.js'
import { redis } from './config/redis.js'
config();
const port =process.env.Port ||3002;
const app=express();

app.use(express.json())

app.use((req,res,next)=>{
    console.log(`${req.method} ${req.url}`);
    next();
}) 
app.use('/',router)
app.listen(port,()=>{
    console.log(`server is running ${port}`);
    
})