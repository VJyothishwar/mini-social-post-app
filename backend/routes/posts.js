const router=require('express').Router(),Post=require('../models/Post'),auth=require('../middleware/auth');
router.get('/',async(req,res)=>res.json(await Post.find().sort({createdAt:-1})));
router.post('/',auth,async(req,res)=>{const{text='',image=''}=req.body;if(!text.trim()&&!image)return res.status(400).json({message:'Add text or image'});res.status(201).json(await Post.create({username:req.user.username,text:text.trim(),image}));});
router.post('/:id/like',auth,async(req,res)=>{const p=await Post.findById(req.params.id);if(!p)return res.status(404).json({message:'Post not found'});const i=p.likes.indexOf(req.user.username);i>=0?p.likes.splice(i,1):p.likes.push(req.user.username);await p.save();res.json(p);});
router.post('/:id/comment',auth,async(req,res)=>{const p=await Post.findById(req.params.id);if(!p)return res.status(404).json({message:'Post not found'});if(!req.body.text?.trim())return res.status(400).json({message:'Comment required'});p.comments.push({username:req.user.username,text:req.body.text.trim()});await p.save();res.json(p);});
module.exports=router;
