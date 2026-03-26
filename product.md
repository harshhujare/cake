# Cake Shop Documentation

## Introduction:-

### Introduction
This project is a comprehensive online Cake Shop e-commerce application developed using the MERN (MongoDB, Express.js, React.js, Node.js) stack. It is designed to provide a seamless cake browsing and purchasing experience for customers while offering a robust administrative dashboard for shop owners to manage their inventory, categories, orders, and users efficiently. 

### Existing System
In a traditional manual cake shop system, customers typically have to visit the store physically or make phone calls to place orders. Inventory tracking, order management, and customer details are often maintained in physical registers or basic spreadsheets. This manual approach leads to inefficiencies, higher chances of human error (such as misplaced orders or incorrect delivery times), difficulty in tracking complex order statuses (e.g., pending, baking, out for delivery), and a lack of real-time insights into the business's daily sales and revenue metrics.

### Need and Scope of Computer System
There is a strong need to digitize the cake ordering and management process to improve the overall customer experience and streamline backend business operations. The scope of this computerized system encompasses two main areas:
1. **Customer Portal:** A customer-facing web application for online ordering, which involves user authentication, cart management, and a secure checkout process detailing delivery preferences (date, time) and custom cake messages.
2. **Admin Portal:** A centralized admin dashboard for management, handling the dynamic product catalog, order status tracking (from pending to delivered), category management, and data visualization. 
This system aims to automate order processing, reduce manual errors, broaden the business's digital reach, and provide a secure, 24/7 accessible storefront.

---

## Proposed System :-

### Objectives
- To develop a user-friendly, responsive e-commerce platform enabling customers to browse cakes, customize orders (adding specific messages), and place online orders efficiently.
- To provide an intuitive, protected Admin Dashboard for managing the product catalog (cakes and categories) and tracking customer orders dynamically.
- To implement a secure, role-based authentication system separating regular customers and administrators.
- To streamline the order fulfillment lifecycle with distinct, easily updatable statuses (Pending, Confirmed, Baking, Out for Delivery, Delivered, Cancelled).

### Requirement Gathering
The system requires a full-stack JavaScript environment with the following key technologies and dependencies:
- **Frontend / Client-side:** React.js to build a dynamic, responsive user interface (encompassing Home, Cake details, Cart, Checkout, Authentication, and Admin pages).
- **Backend / Server-side:** Node.js combined with Express.js to construct RESTful API routes handling product queries, order placement, and user/admin interactions.
- **Database:** MongoDB for robust, document-oriented storage managing collections such as Users, AdminUsers, Cakes, Categories, and Orders/OrderItems.
- **Media Storage:** Cloudinary integration for secure and scalable image uploading and hosting for cake products.
- **Security & Authentication:** `bcryptjs` for secure password hashing and `jsonwebtoken` (JWT) for session management and authorization of protected routes.

### SRS (Software Requirements Specification)

**1. Functional Requirements:**
- **Customer Module:** 
  - Users can register accounts providing their name, email, password, and default address.
  - Registered users can log in, browse the cake collection, and manage items in a shopping cart (adding/removing cakes, adjusting quantities).
  - Users can proceed to checkout, auto-filling their details and specifying a required delivery date, delivery time, and an optional custom message to be written on the cake.
  - Upon successful checkout, users receive immediate order confirmation.
- **Admin Module:** 
  - The system must have a single secure admin account.
  - Admins can log in to a protected dashboard to view overarching metrics (today's orders, total orders, revenue).
  - Admins have full CRUD (Create, Read, Update, Delete) capabilities over Cakes and Categories, including image uploads to Cloudinary.
  - Admins can view complete order details (including customer information) and update order statuses dynamically to reflect fulfillment progress.

**2. Non-Functional Requirements:**
- **Security:** Passwords must be encrypted in the database. Admin endpoints must strictly validate authorization tokens to prevent unauthorized access.
- **Reliability & Availability:** The system should ensure reliable data entry validation (using tools like `express-validator`) and graceful error handling on API endpoints.
- **Maintainability:** The codebase should be structured logically (separating routes, controllers, and models) to allow for easy future enhancements.
