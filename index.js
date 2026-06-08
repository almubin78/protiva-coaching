const express = require('express');
const cors = require('cors');
const app = express()




// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.get('/',(req,res)=>{
    res.send({
        message:'server running'
    })
})
app.post('/add',(req,res)=>{
    const id=req.body.phone
    const name = req.body.name
    res.send({
        message:'hitting post',
        payload:name,id
    })
})

app.listen(5000,()=>{
    console.log('server running index.js ')
})


module.exports = app