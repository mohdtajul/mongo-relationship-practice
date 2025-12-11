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
console.log("ENV TEST =", process.env.DB_URL);

const orderSchema = new mongoose.Schema({
    item: String,
    price: Number
})

const Order = mongoose.model("Order",orderSchema);

const customerSchema = new mongoose.Schema({
    name: String,
    orders: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Order",
        },
    ]
})

const Customer = mongoose.model("Customer", customerSchema);

// const addOrders = async()=>{
//     let res = await Order.insertMany([ 
//         {item: 'samosha', price: 12},
//         {item: 'chips', price: 10},
//         {item: 'chocolate', price: 40}
//     ])
//     console.log(res)
// }



const findCustomers = async()=>{
    
    let result = await Customer.find({}).populate('orders');
    console.log(result[0])
}

// adding new customer and order
const addCust = async()=>{
    const newCust = new Customer({
        name: 'raju kumar',
    })

    const newOrder = new Order({
        item: 'pizza',
        price: 250
    })

    newCust.orders.push(newOrder);
    newCust.save()
    newOrder.save()

    console.log('added user successfully')
}

// deleting customer 
const delCust = async () =>{
    let data = await Customer.findByIdAndDelete("693a9520c35cf29ec49f6d57")
    console.log(data) 
}
//addCust()
//findCustomers()
// addOrders();
delCust()