import express from 'express';
import cookieParser from 'cookie-parser';

const app = express();
const PORT = 3000;

app.use(cookieParser());

app.get('/',(req,res)=>{
    res.cookie('name','express-app',{maxAge:3600000});
    res.send('Hello World!');
})

app.get('/fetch',(req,res)=>{
    console.log(req.cookies);
    res.send(req.cookies);
})

// to remove cookie manually 
app.get('/remove-cookie',(req,res)=>{
    res.clearCookie('name');
    res.send('Cookie removed');
})

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})