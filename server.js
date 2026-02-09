// import required packages
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
const multer = require("multer");
const path = require("path");

// ===== FILE UPLOAD CONFIG =====
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });


// create app
const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));
app.use("/uploads", express.static("uploads"));



// data base connection

mongoose.connect("mongodb+srv://ananth26:kunduu%4026@cluster0.zrntkp7.mongodb.net/devtask?retryWrites=true&w=majority")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));


// ===== USER SCHEMA =====
const userSchema = new mongoose.Schema({
  username: String,
  password: String
});

const User = mongoose.model("User", userSchema);

// ===== PROJECT SCHEMA =====
const projectSchema = new mongoose.Schema({
  userId:String,
  title:String,
  description:String,
  tech:String,
  github:String,
  live:String,
  file:String,
  status:String
});


const Project = mongoose.model("Project", projectSchema);

// ===== REGISTER USER =====
app.post("/register", async (req,res)=>{

  const {username, password} = req.body;

  const existingUser = await User.findOne({username});

  if(existingUser){
    return res.send("User already exists");
  }

  const newUser = new User({
    username: username,
    password: password
  });

  await newUser.save();
  res.send("Registered successfully");
});

// ===== LOGIN USER =====
app.post("/login", async (req,res)=>{

  const {username, password} = req.body;

  const user = await User.findOne({username, password});

  if(!user){
    return res.send("Invalid credentials");
  }

  res.json({
    message: "Login success",
    userId: user._id
  });
});


// ===== ADD PROJECT =====
app.post("/addProject", upload.single("file"), async (req,res)=>{

  try{

    const userId = req.body.userId || "";
    const title = req.body.title || "";
    const description = req.body.description || "";
    const tech = req.body.tech || "";
    const github = req.body.github || "";
    const live = req.body.live || "";

    const filePath = req.file ? req.file.filename : "";
    const status = req.body.status || "Ongoing";


    const newProject = new Project({
      userId: userId,
      title: title,
      description: description,
      tech: tech,
      github: github,
      live: live,
      file: filePath,
      status:status
    });

    await newProject.save();
    res.send("Project added successfully");

  }catch(err){
    console.log(err);
    res.status(500).send("Server error");
  }

});



// ===== GET USER PROJECTS =====
app.get("/getProjects/:userId", async (req,res)=>{

  const projects = await Project.find({userId:req.params.userId});
  res.json(projects);
});

// ===== DELETE PROJECT =====
app.get("/deleteProject/:id", async (req,res)=>{
  await Project.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});

// ===== EDIT PROJECT =====
app.post("/editProject/:id", async (req,res)=>{

  try{

    const {title,description,tech,github,live,status} = req.body;

    await Project.findByIdAndUpdate(req.params.id,{
      title,
      description,
      tech,
      github,
      live,
      status
    });

    res.send("Updated");

  }catch(err){
    console.log(err);
    res.status(500).send("Error");
  }

});



app.listen(5000, () => {
  console.log("Server started on port 5000");
});
