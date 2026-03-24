import express from 'express';
import router from '../route.js';
import multer from 'multer';
import { storage } from './config/multer.js';
import { connectDB } from './config/db.js';
import { Person } from './models/Person.js';

const app= express();
const PORT = 5000;
const upload = multer({storage:storage,
  limits:{fileSize: 5 * 1024 * 1024} // 5MB limit
});

app.use(express.json());
app.use(express.urlencoded({extended:true}))

await connectDB();

// create and save data in database 
app.post('/person',async (req,res)=>{
  console.log(req.body);  
  const {name,age,email} = req.body;
  const newPerson = new Person({
    name, age , email
  })
  await newPerson.save();
  res.send('Person added')
})

// updating data from database
app.put('/person',async (req,res)=>{
  console.log(req.body);
  const {email} = req.body;
  
  const personData = await Person.find({email:email})
  personData.name = "tom";
  console.log(personData);
  await personData.save(); 
  res.send('Person updated');
}) 

// deleting data from database
app.delete('/person/:id',async (req,res)=>{
  const {id} = req.params;
  await Person.findByIdAndDelete(id);
  res.send('Person deleted');
}) 


// learn regex to use in arrow functions in route handler

// set view engine    
// app.set('view engine','ejs')

app.get('/',(req,res)=>{
  // const username ="John Doe";
  // res.render('index',{userName:username})
  res.send('Hello World')
})

app.use('/public',express.static('public'))

// app.use(upload.array());
app.use(upload.single('image'))
app.use('/user',router)


app.post('/form',(req,res)=>{
  console.log(req.body);
  res.json({
    message:"Form data received successfully",
    data:req.body
  })
})

// middleware
app.use((req,res,next)=>{
  console.log(`Request received at ${new Date().toISOString()} for ${req.method} ${req.url}`);
  next();
})

app.post('/users',(req,res)=>{
   const {name , email} = req.body;
   res.json({
    message:`User ${name} with email ${email} created successfully`
   })
})

app.put('/users/:id',(req,res)=>{
  const userId = req.params.id;
  const{name,email}=req.body;
  res.json({
    message:`User with id ${userId} updated to name ${name} and email ${email}`
  })
})
  
app.delete('/users/:id',(req,res)=>{
    const userId=req.params.id; 
    res.json({
      message:`User with id ${userId} deleted successfully`
    })
})

app.get('/things/:name/:id',(req,res)=>{
  const {name,id} = req.params;
  res.send({
    id,
    name 
  })
})

// catch-all invalid routes
app.use((req, res) => {
  res.status(404).json({
    error: "Route not found"
  });
});
 
app.listen(PORT,()=>{
    console.log(`Server running on PORT ${PORT}`)
})