const express=require('express');
require('dotenv').config()
const cors=require('cors');
const to_do_listRouter=require('./routes/to_do_listRouter')
const mongoose=require('mongoose');
const { error } = require('node:console');
const app=express();
app.use(cors());
app.use(express.json())
const port=process.env.PORT || 5173
app.get('/',(req,res)=>{
   res.status(200).json({
    message:"Hello World"
   })
})
mongoose.connect(process.env.Mongo_URL)
.then(()=>{
    console.log("DB connected ✅")
})
.catch((error)=>{
    console.log(error)
})


app.use('/api/todo',to_do_listRouter)
app.listen(port,()=>{
    console.log(`server is runnning at http://localhost:${port}`)
})