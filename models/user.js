const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/openup");

const userSchema = mongoose.Schema({
  username: String,
  name: String,
  age: Number,
  email: String,
  password: String,
  profile: {
    type: String, 
    default: 'profile.jpg'
  },
  posts: [
    {type: mongoose.Schema.Types.ObjectId, ref: "posts"}
  ]
});

module.exports = mongoose.model('user', userSchema);


