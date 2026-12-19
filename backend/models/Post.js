const mongoose=require('mongoose');
const comment=new mongoose.Schema({username:String,text:{type:String,required:true}},{timestamps:true});
module.exports=mongoose.model('Post',new mongoose.Schema({username:{type:String,required:true},text:{type:String,default:''},image:{type:String,default:''},likes:[String],comments:[comment]},{timestamps:true}));
