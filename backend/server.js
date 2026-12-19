require('dotenv').config();
const express=require('express'),cors=require('cors'),mongoose=require('mongoose');
const app=express();
app.use(cors({origin:process.env.CLIENT_URL?process.env.CLIENT_URL.split(','):true,credentials:true}));
app.use(express.json({limit:'5mb'}));
app.get('/',(req,res)=>res.json({message:'Mini Social Post API running'}));
app.use('/api/auth',require('./routes/auth'));
app.use('/api/posts',require('./routes/posts'));
mongoose.connect(process.env.MONGO_URI).then(()=>app.listen(process.env.PORT||5000,()=>console.log('Server running'))).catch(e=>{console.error(e);process.exit(1);});
