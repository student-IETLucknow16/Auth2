const express = require("express")
const app = express();

const morgan = require("morgan")
const userModel = require("./userModel")
const path = require("path")
const cookieParser = require("cookie-parser")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

app.set("view engine", "ejs");
app.use(express.json())
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname,'public')))
app.use(cookieParser());
app.use(morgan("dev"))


app.get("/", function(req,res){
    res.render("index");
})
app.post("/register",function(req,res){
    const {username, email, password} = req.body;
   
    const isAlreadyReg = userModel.findOne({
        $or:[{username},{email}]
    })
    if(isAlreadyReg){
        res.status(409).json({
            message: "User already registered"
        })
    }else{
        bcrypt.genSalt(10, (err,salt) =>{
            bcrypt.hash(password, salt,async (err,hash)=>{
                 let createdUser = await userModel.create({
            username,
            email,
            password : hash
        })
        let token = jwt.sign({email}, "shhhhhhhhhhh");
        res.cookie("token", token);
        res.send(createdUser);
            })
        })
       
    }
})

app.get("/login",function(req,res){
    res.render("login");
})
app.post("/login", async function(req,res){
    const user = await userModel.findOne({email: req.body.email});
    if(!user) res.redirect('/register');
     bcrypt.compare(req.body.password, user.password,function(err,result){
     if(result){
      let token = jwt.sign({email: user.email}, "shhhhhhhhhhh");
        res.cookie("token", token);
     } 
     else res.send("Something went wrong");
     })
})

app.get("/logout", function(req,res){
    res.cookie("token","");
    res.redirect("/");
})









app.listen(3000)