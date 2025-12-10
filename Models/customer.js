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

const addCustomers = async()=>{
    // let cust1 = new Customer({
    //     name: 'rahul kumar',
    // })

    // let order1= await Order.findOne({item:'chips'})
    // let order2= await Order.findOne({item:'chocolate'})
    // cust1.orders.push(order1)
    // cust1.orders.push(order2)

    // let res= await cust1.save()
    // console.log(res)
    let result = await Customer.find({});
    console.log(result)
}

addCustomers()
// addOrders();