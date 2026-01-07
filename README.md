
# 📘 MongoDB Aggregation Framework  
### Learning Notes • Cheatsheet • Hands-on Playground

This repository is a **step-by-step practical guide** to learn **MongoDB Aggregation Framework** using real-world examples.
It works as **notes + cheatsheet + playground** for beginners and intermediate developers.

---

## 🎯 Purpose of This Repository

- Learn MongoDB Aggregation **from basics to advanced**
- Understand **real interview-style queries**
- Practice using **MongoDB Playground in VS Code**
- Learn **data analytics queries** without modifying data
- Build strong fundamentals for **backend & MERN stack**

---

## 📂 Project Structure

.
├── starter.js  
├── playground-mongodb.js  
└── README.md  

---

## ▶️ Steps to Run

### 1️⃣ Clone or Download Repo
```bash
git clone <repo-url>
```

### 2️⃣ Connect MongoDB in VS Code
- Install **MongoDB for VS Code** extension
- Connect to Local MongoDB or MongoDB Atlas

### 3️⃣ Create Database
```js
use("Company");
```

### 4️⃣ Run `starter.js`
- Paste code in MongoDB Playground
- Execute to create:
  - Customers
  - Sales collections

### 5️⃣ Learn Using `playground-mongodb.js`
- Uncomment **one query at a time**
- Run and analyze output
- Modify values and re-run

---

## 🧠 MongoDB Aggregation Basics

Aggregation processes documents through **pipeline stages**.

```js
db.collection.aggregate([
  { stage1 },
  { stage2 }
])
```

Each stage transforms the data and passes it forward.

---

## 🧪 Aggregation Queries Cheatsheet

### 1️⃣ Find Loyal Customers
```js
db.Customers.aggregate([{ $match: { loyalty: true } }])
```

### 2️⃣ Sales from Store A
```js
db.Sales.aggregate([{ $match: { store: "A" } }])
```

### 3️⃣ Sort Sales by Date
```js
db.Sales.aggregate([{ $sort: { date: -1 } }])
```

### 4️⃣ Sort Sales by Quantity
```js
db.Sales.aggregate([{ $sort: { quantity: -1 } }])
```

### 5️⃣ Recent 2 Sales
```js
db.Sales.aggregate([
  { $sort: { date: -1 } },
  { $limit: 2 }
])
```

### 6️⃣ Quantity Sold per Item
```js
db.Sales.aggregate([
  { $group: { _id: "$item", totalQuantity: { $sum: "$quantity" } } }
])
```

### 7️⃣ Store + Category Quantity
```js
db.Sales.aggregate([
  {
    $group: {
      _id: { store: "$store", category: "$category" },
      totalQuantity: { $sum: "$quantity" }
    }
  }
])
```

### 8️⃣ Total Revenue
```js
db.Sales.aggregate([
  {
    $group: {
      _id: null,
      totalRevenue: { $sum: { $multiply: ["$quantity", "$price"] } }
    }
  }
])
```

### 9️⃣ Add Revenue Field
```js
db.Sales.aggregate([
  { $addFields: { revenue: { $multiply: ["$quantity", "$price"] } } }
])
```

### 🔟 Average Quantity per Store
```js
db.Sales.aggregate([
  { $group: { _id: "$store", averageQuantity: { $avg: "$quantity" } } }
])
```

### 1️⃣1️⃣ Sales After Date
```js
db.Sales.aggregate([
  { $match: { date: { $gte: ISODate("2024-06-02T00:00:00Z") } } }
])
```

---

## 🔗 Joins Using `$lookup`

### Sales with Customer Names
```js
db.Sales.aggregate([
  {
    $lookup: {
      from: "Customers",
      localField: "customer_id",
      foreignField: "_id",
      as: "customer"
    }
  },
  { $unwind: "$customer" }
])
```

---

## 📅 Date Grouping

```js
db.Sales.aggregate([
  {
    $group: {
      _id: { $dateToString: { format: "%Y-%m-%d", date: "$date" } },
      totalQuantity: { $sum: "$quantity" }
    }
  }
])
```

---

## 🪣 Bucketing Example

```js
db.Sales.aggregate([
  {
    $bucket: {
      groupBy: "$quantity",
      boundaries: [0, 6, 10, 20],
      default: "Other",
      output: {
        count: { $sum: 1 },
        items: { $push: "$item" }
      }
    }
  }
])
```

---

## 📌 Aggregation Stages Summary

| Stage | Description |
|-----|------------|
| $match | Filter |
| $sort | Sort |
| $limit | Limit |
| $group | Aggregate |
| $lookup | Join |
| $unwind | Flatten |
| $project | Shape |
| $addFields | Compute |
| $bucket | Range grouping |

---

## 🚀 Best Way to Learn
- Run → Observe → Modify → Repeat

Happy Learning 🚀
