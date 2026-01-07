// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// The current database to use.
use("Company");

// db.Customers.find({});

// Aggregation


// ----------------------------------------------------
// 16) How can we bucket sales  into quantity
// ranges of 0-5 , 6-10 , 11-20

db.Sales.aggregate([
      {
            $bucket: {
                  groupBy: "$quantity",
                  boundaries: [0, 6, 10, 20],
                  default: "Other",
                  output: {
                        count: { $sum: 1 },
                        items:{
                                $push:"$item"
                        }
                  }
            }
      }
])


// ----------------------------------------------------
// 15) How do we get total quantity sold
// per day
// db.Sales.aggregate([
//         {
//                 $group:{
//                         _id:{
//                                 $dateToString:{
//                                         format:"%Y-%m-%d",
//                                         date:"$date"
//                                 }
//                         },
//                         totalQuantity:{
//                                 $sum:"$quantity"
//                         }
//                 }
//         }
// ])

// ----------------------------------------------------
// 14 ) How do we get total quantity sold grouped by whether the customer
// is loyal or not

// db.Sales.aggregate([
//         {
//                 $lookup: {
//                   from: "Customers",
//                   localField: "customer_id",
//                   foreignField: "_id",
//                   as: "customer"
//                 }
//         },{
//                 $unwind:"$customer"
//         },{
//                 $group:{
//                         _id:"$customer.loyalty",
//                         totalQuantity:{
//                                 $sum:"$quantity"
//                         }
//                 }
//         }
// ])

// ----------------------------------------------------
//13 How can we get list of sales where customer loyalty is true

// db.Sales.aggregate([
//         {
//                 $lookup: {
//                   from: "Customers",
//                   localField: "customer_id",
//                   foreignField: "_id",
//                   as: "customer"
//                 }
//         },{
//                 $unwind:"$customer"
//         },{
//                 $match:{
//                         "customer.loyalty":true
//                 }
//         },{
//                 $project:{
//                         item:1,
//                         price:1,
//                         quantity:1,
//                         category:1,
//                         store:1,
//                         date:1,
//                         customerName:"$customer.name",
//                         _id:1
//                 }
//         }
// ])



// ----------------------------------------------------
//12 ) How do we show sales with Customers names(included)

// db.Sales.aggregate([
//         {
//                 $lookup: { // join in sql
//                     from :"Customers",
//                     localField:"customer_id",
//                     foreignField:"_id",
//                     as:"customer"
//                 }
//         },{
//                 $unwind:"$customer"
//         },{
//                 $project:{
//                         item:1,//0 or 1
//                         price:1,
//                         quantity:1,
//                         category:1,
//                         store:1,
//                         date:1,
//                         customer_id:1,
//                         _id:1,
//                         customerName:"$customer.name"
//                 }
//         }
// ])

// db.Sales.aggregate([
//         {
//                 $lookup: {
//                     from :"Customers",
//                     localField:"customer_id",
//                     foreignField:"_id",
//                     as:"customer"
//                 }
//         },{
//                 $unwind:"$customer"
//         }
// ])

// db.Sales.aggregate([
//         {
//                 $lookup: {
//                     from :"Customers",
//                     localField:"customer_id",
//                     foreignField:"_id",
//                     as:"customer"//[]
//                 }
//         }
// ])



// ----------------------------------------------------

// 11 How do filter sales that happened on after 2 june 2024

// db.Sales.aggregate([
//         {
//                 $match:{
//                         date:{
//                                 $gte:ISODate("2024-06-02T00:00:00Z")
//                         }
//                 }
//         }
// ])



// ----------------------------------------------------

// how do we find the average quantity sold per store
// A-> 10 (doc1-A+doc2-A....n)/n
// B-> 15 (doc1-B+doc2-B....n)/n

// db.Sales.aggregate([
//         {
//                 $group:{
//                         _id:"$store",
//                         averageQuantity:{
//                                 $avg:"$quantity"
//                         }
//                 }
//         }
// ])





// ----------------------------------------------------

// 9) How do we add a field revenue (quantity * price) to the sales collection
// only for the current document - not make changes to the database
// db.Sales.aggregate([
//         {
//                 $addFields:{
//                         revenue:{
//                                 $multiply:["$quantity","$price"]
//                         }
//                 }
//         }
// ])



// ----------------------------------------------------
// 8) How can we get total revenue for Sales
// db.Sales.aggregate([
//         {
//                 $group:{
//                         _id:null,
//                         totalRevenue:{
//                                 $sum:{
//                                         $multiply:["$quantity","$price"]
//                                 }
//                         }
//                 }
//         }
// ])





// ----------------------------------------------------
// 7) How can we get total quantity sold for each
// combination of store and category ?
// A-fruit , A-veg , B-fruit , B-veg

// db.Sales.aggregate([
//         {
//                 $group:{
//                         _id:{
//                                 store:"$store",
//                                 category:"$category"
//                         },
//                         totalQuantity:{
//                                 $sum:"$quantity"
//                         }
//                 }
//         }
// ])








// ----------------------------------------------------
// 6) What is the total quantity sold for each item in the sales collections ?
// group
// broccoli-> 10
// apple-> 5
// banana-> 15
// carrot-> 8

// db.Sales.aggregate([
//         {
//                 $group:{
//                         _id:"$item",
//                         totalQuantity:{
//                                 $sum:"$quantity"
//                         }
//                 }
//         }
// ])



// ----------------------------------------------------
// 5 ) How do we get 2 most recent sales
// db.Sales.aggregate([
//         {
//                 $sort:{
//                         date:-1
//                 },
//         },
//         {
//                 $limit: 2
//         }
// ])


// ----------------------------------------------------
// 4) Ho we get sales by quantity order in descending order
// db.Sales.aggregate([
//         {
//                 $sort:{
//                         quantity:-1
//                 }
//         }
// ])

// ----------------------------------------------------
// 3) Ho we get sales by date in descending order

// db.Sales.aggregate([
//         {
//                 $sort:{
//                         date:-1 // 1 for ascending
//                 }
//         }
// ])



// ----------------------------------------------------
// 2 ) List all sales from store "A"

// db.Sales.aggregate([
//         {
//                 $match:{
//                         store:"A",
//                         // quantity:{
//                         //         $gte:6
//                         // }
//                 }
//         }
// ])


// ----------------------------------------------------
// 1) Find all customers who are loyal
// db.Customers.aggregate([
//         {
//                 $match:{
//                         loyalty:true
//                 }
//         }
// ])


