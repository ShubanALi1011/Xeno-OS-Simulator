import express from 'express';import cors from 'cors';import mongoose from 'mongoose';import dotenv from 'dotenv';import progressRoutes from './routes/progress.js';
dotenv.config();const app=express();app.use(cors({origin:process.env.CLIENT_ORIGIN||'http://localhost:5173'}));app.use(express.json({limit:'1mb'}));
app.get('/api/health',(req,res)=>res.json({status:'ok',service:'Xeno OS Simulator API',database:mongoose.connection.readyState===1?'connected':'disconnected'}));
app.use('/api/progress',progressRoutes);
app.use((err,req,res,next)=>{console.error(err);res.status(500).json({error:'Internal server error'});});
const port=process.env.PORT||5000;app.listen(port,async()=>{console.log(`Xeno OS API listening on http://localhost:${port}`);if(process.env.MONGODB_URI){try{await mongoose.connect(process.env.MONGODB_URI);console.log('MongoDB connected');}catch(e){console.error('MongoDB unavailable; API health and frontend-only mode remain usable:',e.message);}}});
