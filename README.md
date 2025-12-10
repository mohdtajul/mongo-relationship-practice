📘 MongoDB & Mongoose Relationships Practice

 > This repository contains simple practice code demonstrating how to work with MongoDB relationships using Mongoose.
> It shows how to implement a One-to-Many relationship between Customer and Order models using:

ObjectId references

> ref for model linking

> MongoDB Atlas connection

> This repo is only for backend practice — no frontend/UI is included.

📁 Features

> Connect Node.js to MongoDB Atlas using .env

> Create Order documents

> Create Customer documents with multiple Orders

> Push existing orders into a customer’s orders array

> Fetch customers and view referenced order IDs

> Demonstrates clean schema structure using ref

🗂️ Models Used
> Order Model

> item (String)

> price (Number)

> Customer Model

> name (String)

orders → Array of ObjectId referencing Order

🚀 How to Run

> Clone this repo

> Install dependencies:

> npm install

> Add your .env file

Run the file:

node Models/user.js