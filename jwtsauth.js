import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const app = express();
const PORT = 3000;

app.use(express.json());


app.get("/", (req, res) => {
  res.send("Hello World");
});

const users = [];

app.post("/register", async (req, res) => {
  const { username, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  users.push({
    username,
    password: hashedPassword,
  });
  res.send("User registered");
});

app.post('/login',(req,res)=>{ 
    const {username,password} = req.body;
    const user = users.find(u=> u.username === username);
    if(!user || ! bcrypt.compare(password,user.password)){
        return res.status(401).send('Invalid credentials');
    }
    const token = jwt.sign({username:user.username},'test#secret',{expiresIn:'1h'});
    res.json({token});
}) 

app.get('/dashboard',(req,res)=>{
    const authHeader = req.headers.authorization;
    if(!authHeader || !authHeader.startsWith('Bearer ')){
        return res.status(401).send('Unauthorized');
    }
    const token = authHeader.substring(7);
    try{
        const decoded = jwt.verify(token,'test#secret');
        res.json({message:'Welcome to the dashboard', user:decoded});
    }catch(err){
        res.status(401).send('Invalid token');
    }
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
