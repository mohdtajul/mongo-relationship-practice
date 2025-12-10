const mongoose = require('mongoose')
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "../.env") });

// mongodb connection
main()
.then(()=>{console.log("Database connected successfully")})
.catch(err => console.log(err))

async function main(){
    await mongoose.connect(process.env.DB_URL)
}

// user schema to store user info
const userSchema = new mongoose.Schema({
    username: String,
    email: String,
})

// post schema to store post info 
const postSchema = new mongoose.Schema({
    content: String,
    likes: Number,
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }
})

// created models for both schema's
const User = mongoose.model('User',userSchema)
const Post = mongoose.model('Post',postSchema)

// adding data to both user & post document
const getData = async()=>{

    const result = await Post.findOne({}).populate('user','username')
    console.log(result)
    // const user1 = new User({
    //     username: 'rahul kumar',
    //     email: 'rahul384@gmail.com',
    // })

    // const post1 = new Post({
    //     content: 'this is my first post on this platform so pls support me',
    //     likes: 844,
    // })

    // // post ke user key me user ko dal diya
    // post1.user = user1;

    // // dono ko database me save kr diya 
    // await user1.save()
    // await post1.save()
}

// function call
getData()