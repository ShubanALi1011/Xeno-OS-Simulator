import {Router} from 'express';
import Progress from '../models/Progress.js';
const router=Router();
router.get('/:userId',async(req,res,next)=>{try{const doc=await Progress.findOne({userId:req.params.userId});res.json(doc||{userId:req.params.userId,completed:[],bookmarks:[]});}catch(e){next(e)}});
router.put('/:userId',async(req,res,next)=>{try{const {completed=[],bookmarks=[]}=req.body;if(!Array.isArray(completed)||!Array.isArray(bookmarks))return res.status(400).json({error:'completed and bookmarks must be arrays'});const doc=await Progress.findOneAndUpdate({userId:req.params.userId},{completed,bookmarks,updatedAt:new Date()},{new:true,upsert:true,runValidators:true});res.json(doc);}catch(e){next(e)}});
export default router;
