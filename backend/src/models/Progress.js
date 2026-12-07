import mongoose from 'mongoose';
const progressSchema=new mongoose.Schema({userId:{type:String,required:true,index:true},completed:{type:[String],default:[]},bookmarks:{type:[String],default:[]},updatedAt:{type:Date,default:Date.now}},{timestamps:true});
export default mongoose.model('Progress',progressSchema);
