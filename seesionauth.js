import express from "express";
import session from "express-session";

const app = express();
const PORT = 3000;

app.use(express.json());

app.use(
  session({
    secret: "my-secret-key",
    resave: false,
    saveUninitialized: false,
  })
);

app.get("/", (req, res) => {
  res.send("Hello World");
});

const users = [];

app.post("/register", (req, res) => {
  const { username, password } = req.body;
  users.push({
    username,
    password,
  });
  res.send("User registered");
});

app.post('/login',(req,res)=>{
    const {username,password} = req.body;
    const user = users.find(u=> u.username === username && u.password === password);
    if(!user){
        return res.status(401).send('Invalid credentials');
    }
    req.session.user = user;
    res.send('User logged In');
})

app.get('/dashboard',(req,res)=>{
    if(!req.session.user){
        return res.status(401).send('Unauthorized');
    }
    res.send(`Welcome ${req.session.user.username}`);
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
