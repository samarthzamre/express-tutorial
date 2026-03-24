import express from 'express';
import session from 'express-session';

const app=express();
const PORT=3000;

app.use(session({
    secret:'sample-secret',
    resave:false,
    saveUninitialized:true
}))
app.get('/',(req,res)=>{
    console.log('Hello World');
    res.send('Hello World');
})

app.get('/visit',(req,res)=>{
    if(req.session.page_views){
        req.session.page_views++;
    } else {
        req.session.page_views=1;
    }
    res.send(`You have visited this page ${req.session.page_views} times.`);
})

app.get('remove-visit',(req,res)=>{
    req.session.destroy();
    res.send('Session destroyed');
})


app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})