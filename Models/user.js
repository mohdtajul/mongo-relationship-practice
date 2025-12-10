const mongoose = require('mongoose')
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "../.env") });
//require("dotenv").config({ path: "../.env" }); // ../ se bhr jayega and .env mil jayega agr models folder me hi .env hoti to config me path nhi btana pdata hme



// mongodb connection
main()
.then(()=>{console.log("Database connected successfully")})
.catch(err => console.log(err))

async function main(){
    await mongoose.connect(process.env.DB_URL)
}
console.log("ENV TEST =", process.env.DB_URL);


// Created schema || one to few relationship
const userSchema = new mongoose.Schema({
    username: String,
    addresses:[
        {
            _id: false,
            location: String,
            city: String,
        },
    ],
})

// Created model
const User = mongoose.model("User",userSchema);

// Created function to insert doucument in db
const addUsers = async()=>{
    let user1 = new User({
        username: 'akil',
        addresses: [{
            location: "mahoba up",
            city: 'mahoba',
        }]
    })
    user1.addresses.push({location: 'mahoba up', city: 'mahoba'})
    let result = await user1.save()
    console.log(result)
}

// function call
addUsers()
