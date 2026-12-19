const jwt=require('jsonwebtoken');
module.exports=(req,res,next)=>{try{const t=(req.headers.authorization||'').replace('Bearer ','');req.user=jwt.verify(t,process.env.JWT_SECRET);next();}catch{res.status(401).json({message:'Login required'});}};
