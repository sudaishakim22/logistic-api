# 📦 Logistics Shipment API (NestJS)

A simple logistics backend application built with **NestJS** that allows users to create, track, update, filter, and cancel shipment orders. This project was created as part of a **technical take-home test**.

---

## 🚀 Features

* Create shipment order
* Auto-generate **unique tracking number**
* Default order status: **Pending**
* View all orders
* Filter orders by:

  * Status
  * Sender name
  * Recipient name
* Track order by tracking number
* Update order status (`Pending`, `In Transit`, `Delivered`)
* Cancel order (**only if status is Pending**)
* Request validation with clear error messages
* Interactive **Swagger API Documentation**

---

## 🛠 Tech Stack

* **Node.js**
* **NestJS**
* **PostgreSQL**
* **TypeORM**
* **Swagger (OpenAPI)**
* **class-validator**

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository

```bash
git clone <repository-url>
cd logistic-api
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Setup Database

Create a PostgreSQL database:

```sql
CREATE DATABASE logistics_db;
```

Update database config in `app.module.ts` if needed:

```ts
username: 'postgres',
password: 'postgres',
database: 'logistic_db'
```

### 4️⃣ Run Application

```bash
npm run start:dev
```

Server will run on:

```
http://localhost:3000
```

---

## 📘 Swagger API Documentation

Swagger is fully configured and documented.

➡️ **Open Swagger UI:**

```
http://localhost:3000/api
```

Swagger includes:

* Endpoint descriptions
* Request body examples
* Enum values
* Query parameters for filtering
* Success & error responses

---

## 📌 API Endpoints Summary

### ➕ Create Order

```
POST /orders
```

**Request Body Example**

```json
{
  "senderName": "John Doe",
  "recipientName": "Jane Smith",
  "origin": "Jakarta",
  "destination": "Surabaya"
}
```

---

### 📄 Get All Orders (with Filters)

```
GET /orders?status=Pending&sender=John&recipient=Jane
```

**Query Parameters (Optional):**

* `status` → Pending | In Transit | Delivered | Canceled
* `sender` → partial sender name
* `recipient` → partial recipient name

---

### 🔍 Track Order by Tracking Number

```
GET /orders/{trackingNumber}
```

---

### 🔄 Update Order Status

```
PATCH /orders/{trackingNumber}/status
```

**Request Body Example**

```json
{
  "status": "In Transit"
}
```

---

### ❌ Cancel Order

```
PATCH /orders/{trackingNumber}/cancel
```

> ⚠️ Only orders with **Pending** status can be canceled.

---

## ❗ Validation & Error Handling

All required fields are validated.

### Example Validation Error Response

```json
{
  "statusCode": 400,
  "message": [
    "senderName should not be empty",
    "recipientName should not be empty"
  ],
  "error": "Bad Request"
}
```

---

## ✅ Notes for Reviewer

* This project focuses on **clean architecture**, **validation**, and **API documentation**
* Swagger UI is provided to test all features easily
* Database synchronization is enabled for simplicity (`synchronize: true`)

---


✨ Thank you for reviewing this project!
