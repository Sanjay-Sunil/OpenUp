const express = require("express");
const cookieParser = require("cookie-parser");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const userModel = require('./models/user');
const postModel = require('./models/posts');
const upload = require("./utils/multerConfig");
const path = require("path");
const user = require("./models/user");
const app = express();
app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname , "public")));



app.get('/', (req, res) => {
  res.render("index");
})
app.get('/profile',isLoggedIn, async (req, res) => {
  let user = await userModel.findOne({email: req.user.email}).populate("posts");
  res.render("profile", {user});
})

app.get("/like/:id", isLoggedIn, async (req,res) => {
  let post = await postModel.findOne({_id: req.params.id}).populate("user");
  
  if(post.likes.indexOf(req.user.userid) === -1){
    post.likes.push(req.user.userid);
  }else {
    post.likes.splice(post.likes.indexOf(req.user.userid), 1);
  }
  await post.save();
  res.redirect("/profile");

});

app.get("/profile/upload", (req,res) => {
  res.render("test");


});

app.post("/upload", upload.single("image"), isLoggedIn, async (req,res) => {
  console.log(req.file);
  let user = await userModel.findOne({email: req.user.email});
  user.profile = req.file.filename;
  await user.save();
  res.redirect("profile");
})


app.get("/edit/:id",isLoggedIn, async (req, res) => {
  let post = await postModel.findOne({_id: req.params.id});
  res.render("edit", {post});
});

app.post("/edit/:id", isLoggedIn, async (req,res) => {
  let post = await postModel.findOneAndUpdate({_id: req.params.id}, {heading: req.body.heading, content: req.body.content}, {new: true});
  // console.log(post);
  res.redirect("/profile");
  
});

app.get("/delete/:id",isLoggedIn, async (req,res) => {
  let post = await postModel.findOneAndDelete({_id: req.params.id});
  // console.log(post);
  res.redirect("/profile");
  
})

app.post("/register", async (req, res) => {
  let { email, password, name, username, age } = req.body;
  let user = await userModel.findOne({ email });
  if (user) return res.render("login");

  bcrypt.genSalt(10, (err, salt) => {
    bcrypt.hash(password, salt, async (err, hash) => {
      let user = await userModel.create({
        username,
        email,
        age,
        name,
        password: hash
      });

      let token = jwt.sign({ email: email, userid: user._id }, "AXJ3und0c0jejiomvnz-0cwwfmlkacpzkcp");
      res.cookie("token", token);
      res.redirect("/profile");

    })
  })
});

app.get("/login",(req, res) => {
  res.render("login");
})

app.get("/logout", async(req, res) => {
  res.cookie("token", "");
  res.redirect("/login");
  
});

app.post("/login", async(req, res) => {
  const { email, password } = req.body;
  let user = await userModel.findOne({ email });
  if (!user) return res.status(500).send("Something went wrong");

   bcrypt.compare( password,  user.password, (err, result) => {
    if (result) {
      
      let token = jwt.sign({ email: email, userid: user._id }, "AXJ3und0c0jejiomvnz-0cwwfmlkacpzkcp");
      res.cookie("token", token);
      res.redirect("/profile");
    }
    else {
      res.render("login");
    }
  })

});

app.post("/post",isLoggedIn, async (req,res) => {
  let {heading, content} = req.body;
  let user = await userModel.findOne({email: req.user.email});
  
  let post = await postModel.create({
    user : user._id,
    heading: heading,
    content : content,
  });
  // console.log(post);
  

  user.posts.push(post._id);
  await user.save();
  res.redirect("/profile");
});

function isLoggedIn( req, res, next) {
  if (!req.cookies || !req.cookies.token|| req.cookies.token === "") {
    // Handles undefined/absent
    return res.redirect('/login');
    
  }else {

  let data = jwt.verify(req.cookies.token ,"AXJ3und0c0jejiomvnz-0cwwfmlkacpzkcp");

  req.user = data;

  next();
  // Proceed if valid
    
  }
  
}



app.listen(3000);