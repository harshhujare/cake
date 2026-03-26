# 1. INTRODUCTION

The Cake Shop Management System is an automated web-based e-commerce solution designed to modernize the traditional process of ordering cakes and managing a bakery business. Traditional cake shops rely on manual orders, phone calls, and physical registers to keep track of inventory and deliveries, which are time-consuming and prone to human errors. To overcome these limitations, this project provides a comprehensive online platform that ensures accuracy, efficiency, and real-time order tracking.

The system allows customers to browse a digital catalog of bakery products, customize orders with special messages, and place them securely with specified delivery dates and times. By using the MERN stack (MongoDB, Express.js, React.js, Node.js), the system effectively bridges the gap between the bakery and its customers. This reduces manual intervention and eliminates lost or misplaced orders.

The application provides separate login interfaces for administrators and customers. Administrators can manage the product catalog, update order statuses dynamically, and view business analytics. Customers can securely log in to browse products, manage their shopping carts, and view order history. All data is securely stored in a structured MongoDB database, ensuring organized record management and easy retrieval.

The system is developed using React.js to build the graphical user interface, providing a user-friendly and responsive web application experience. The Node.js and Express.js backend handles order processing, data storage and retrieval, and authentication. Cloudinary is integrated for robust image management. The integration of these components creates a complete and functional e-commerce automation system.

## 1.1 EXISTING SYSTEM

In most traditional cake shops, orders are recorded using manual methods such as phone calls, physical visits, paper registers, or basic spreadsheets. However, these methods have several limitations and challenges.

The manual ordering system consumes valuable time for both the customers and the staff. Staff must note down each customer's details, order specifications, and delivery time individually, which reduces overall productivity. Additionally, manual records are highly prone to human errors such as incorrect delivery dates, misplaced order slips, or forgotten custom cake messages.

Tracking the progress of an order (e.g., from pending to baking to out for delivery) is extremely difficult without an integrated digital system. The existing systems also lack real-time monitoring and reporting features. Generating sales summaries, calculating daily revenue, and tracking top-selling categories require additional manual effort.

Due to these limitations, there is a need for a more efficient, secure, and automated e-commerce solution, which can be achieved through a computerized web application.

## 1.2 NEED AND SCOPE OF COMPUTER SYSTEM

In the bakery business, accurate order management plays a vital role in customer satisfaction. Traditional order systems consume time and are prone to human errors, leading to incorrect deliveries and dissatisfied customers. Managing and calculating daily sales manually can also be inefficient.

With the advancement of technology, there is a need for a secure, automated, and accurate platform that reduces manual effort and improves reliability. A Cake Shop Management System fulfills this need by allowing customers to browse and order online, while the admin can track and manage orders centrally. It ensures transparency, reduces administrative workload, and saves time.

The scope of this system includes automating the cake ordering process using a web platform. The system allows admins to manage inventory, update order statuses, and view sales dashboards. Customers can log in to view products, add to cart, and check out with delivery preferences. The system supports secure data storage and real-time tracking.


# 2. PROPOSED SYSTEM

The proposed system is an online Cake Shop Management System designed to automate and simplify the ordering process. The system uses web technologies to provide a digital storefront, allowing customers to place orders online seamlessly. This eliminates the need for manual order taking and reduces the chances of errors.

In the proposed system, the product catalog is managed through an admin portal. During orders, customers select products, specify quantities, provide delivery dates, and make secure checkouts. The system records orders automatically with timestamps and customer details.

The system provides separate login modules for admins and customers. Admins can add or manage cake details, oversee order progress, and check daily revenue. Customers can log in to manage their cart and place orders. All data is stored in a MongoDB database.

The proposed system improves accuracy, reduces manual effort, saves time, and ensures secure and transparent business management. It provides a modern digital solution suitable for today’s e-commerce environment.

## 2.1 OBJECTIVES -

• To develop an automated e-commerce system for a cake shop using the MERN stack.
• To reduce manual effort and save time during order processing.
• To eliminate order misplacement and improve order accuracy.
• To provide a secure and reliable portal for customer registration and checkout.
• To maintain digital sales records for easy storage and retrieval.
• To allow administrators to manage inventory and monitor daily revenue efficiently.
• To enable customers to specify delivery dates, times, and custom messages.
• To create a user-friendly and responsive graphical interface using React.js.
• To ensure transparency and improve overall business management.

## 2.2 Requirement Gathering -

Requirement gathering is the process of identifying and analyzing the needs of users and the system before development. For the Cake Shop Management System, requirements were collected by understanding the problems in the existing manual bakery and discussing the needs of owners and customers.

The primary requirement identified was the need for an online ordering system that reduces manual effort and improves customer reach. Store owners require a dashboard that can easily update products, track orders, and monitor sales. Customers require a seamless shopping experience with cart management and secure checkout.

Another important requirement is the ability to securely upload and host dynamic cake images. The system must also safely manage user credentials and protect administrative endpoints from unauthorized access. The system must store order history logically for future reference.

Based on these gathered requirements, the system was designed using MongoDB, Express.js, React.js, and Node.js to provide a complete e-commerce solution.

## 2.3 Specific Requirements Specification (SRS) -

1. Introduction
1.1 Purpose
The purpose of this project is to develop a Cake Shop Management System that automates the ordering process using web technologies. The system aims to reduce manual effort, prevent ordering errors, and improve customer experience.

1.2 Scope
The system provides a customer-facing portal and an admin dashboard. Customers browse cakes, place orders, and track them. Admins manage the catalog and update order statuses. The system is developed as a full-stack web application.
________________________________________
2. Overall Description
2.1 Product Perspective
The system is a web-based e-commerce application developed using React.js for the frontend and Node.js/Express.js for the backend. It uses MongoDB for database management and Cloudinary for image hosting.

2.2 Product Functions
• Customer authentication and profile management
• Cake browsing and category filtering
• Shopping cart and checkout functionality
• Order placement with delivery specifications
• Admin login and protected dashboard
• Product and category CRUD operations
• Order status management

2.3 User Classes
• Admin: Can manage products, update order statuses, and view business analytics.
• Customer: Can log in, browse products, add to cart, and place orders.
________________________________________
3. Functional Requirements
1. The system shall allow customers to sign up and log in securely.
2. The system shall display a catalog of available cakes.
3. The system shall allow customers to manage a shopping cart.
4. The system shall process checkouts with delivery date, time, and custom message inputs.
5. The system shall provide an admin dashboard for centralized management.
6. The system shall allow admins to securely upload cake images to Cloudinary.

4. Non-Functional Requirements
1. The system should be secure and encrypt customer passwords.
2. The system should be user-friendly with a responsive design for mobile and desktop.
3. The system should respond quickly during page navigation.
4. The system should reliably store order data in MongoDB.
5. The system should handle concurrent user sessions seamlessly.

5. Hardware Requirements
• Computer/Laptop/Mobile Device
• Internet Connection
• Minimum 4GB RAM (For Server Hosting)
________________________________________
6. Software Requirements
• Operating System: Windows / Linux / macOS
• Technologies: MERN Stack (MongoDB, Express, React, Node)
• Libraries/Services: bcryptjs, jsonwebtoken, Cloudinary, express-validator
________________________________________

# 3. SYSTEM ANALYSIS

## 3.1 System Diagrams :

1. Data Flow Diagram (DFD) :
Level 0 DFD illustrates the interaction between the User (Customer/Admin), the Web System, and the Database Management system. The User requests products, and the System returns product lists. The User submits an order, and the System processes and confirms the order from the database.

2. Entity Relationship Diagram (ERD) :
- User (1) ---- (<) Order
- Order (1) ---- (<) OrderItem
- OrderItem (>) ---- (1) Cake
- Cake (>) ---- (1) Category

3. UML :

a. Use Case Diagram :
- Customer Actors: Browse Cakes, Manage Cart, Login/Register, Place Order
- Admin Actors: Manage Products, Manage Categories, Manage Orders, View Dashboard

b. Class Diagram :
- Admin: adminId, username, password -> login(), manageProducts(), manageOrders()
- User: userId, name, email, password, address -> register(), login(), placeOrder()
- Cake: cakeId, name, price, description, category, imageURL -> addCake(), updateCake()
- Order: orderId, userId, date, time, status, message, totalAmount -> updateStatus()


# 4. SYSTEM DESIGN

## 4.1 Database Design :-

Cakes Table/Collection:
Column Name | Data Type | Nullable 
--- | --- | ---
CakeID | ObjectId | No
Name | String | No
Price | Number | No
Description | String | No
Category | ObjectId (Ref)| No
ImageURL | String | No

Users Table/Collection:
Column Name | Data Type | Nullable
--- | --- | ---
UserID | ObjectId | No
Name | String | No
Email | String | No
Password | String | No
Address | String | No

Orders Table/Collection:
Column Name | Data Type | Nullable
--- | --- | ---
OrderID | ObjectId | No
User | ObjectId (Ref)| No
Items | Array | No
DeliveryDate| Date | No
DeliveryTime| String | No
CustomMessage| String | Yes
Status | String | No
Total | Number | No

Categories Table/Collection:
Column Name | Data Type | Nullable
--- | --- | ---
CategoryID | ObjectId | No
Name | String | No

## 4.2 Main Form :

1) Customer Signup & Login Form
2) Home Page (Hero section, Featured Cakes)
3) Cakes Grid Page
4) Cake Details Page
5) Shopping Cart & Checkout Form
6) Admin Login Form
7) Admin Dashboard (Overview metrics)
8) Admin Cake & Category Management Form
9) Admin Order Management Form

## 4.3 OUTPUT DESIGN

1) Customer Checkout Module:
- Successful Checkout Output: Order confirmation screen displaying the assigned order ID, total price, and expected delivery date.
- Unsuccessful Checkout Output: Error pop-ups informing about missing fields (e.g., empty phone number or address).

2) Admin Dashboard Order Module:
- Dashboard View: Displaying tabular outputs of pending, completed, and in-progress orders, along with today's revenue calculations.
- Order update notifications upon changing the order status.

3) Product Modules:
- Dynamic grid representation displaying image, name, and price for easy customer browsing.


# 5. IMPLEMENTATION

## 5.1 System Requirements-

Hardware :
• Hard disk : Minimum 256 GB storage (Server side)
• RAM : 4.00 GB
• Processor : Intel(R) Core(TM) i3 or higher
• Internet Connection : Required for accessing the web app

Software :
• Operating System : Windows / Linux / macOS
• Frontend : React.js, HTML, CSS, JavaScript
• Backend : Node.js, Express.js
• Database : MongoDB
• Image Hosting : Cloudinary

## 5.2 User Guidelines-
When navigating to the application for the first time, customers can browse the homepage's featured catalogs. To place an order, the user must navigate to the Signup page and create an account. After logging securely, items can be added to the shopping cart, and the checkout process can be initiated by specifying delivery times and messages. Admins can log in via a dedicated secure gateway to monitor the dashboard and manage the entire business inventory.

## 5.3 Installation Process-
1) Install Node.js (version 14 or above) and configure a local or atlas MongoDB cluster.
2) Setup `.env` files with strict parameters for the MongoDB URI, JWT Secret keys, and Cloudinary access credentials.
3) Use package managers to configure required libraries (`npm install` inside both Backend API folder and Frontend React folder).
4) Start the backend backend server daemon utilizing `node` or `nodemon`.
5) Initiate the React frontend development server using `npm run start`.


# 6. OUTPUT REPORTS

User_Details Reports :
UserID | Name | Email | Address
--- | --- | --- | ---
U-101 | John Doe | john@test.com | 123 Baker St
U-102 | Jane Smith | jane@example.com | 456 Main St

Order_Details Reports :
Order ID | Customer | Amount | Status | Delivery Date
--- | --- | --- | --- | ---
ORD-01 | John Doe | $45.00 | Pending | 2026-03-22
ORD-02 | Jane Smith | $30.00 | Delivered| 2026-03-20

Cakes Catalog Reports :
Cake Name | Category | Price | Status
--- | --- | --- | ---
Chocolate Truffle | Chocolate | $25.00 | Available
Strawberry Delight| Fruit | $22.00 | Available
Vanilla Cream | Regular | $18.00 | Sold Out


# 7. Conclusion & Suggestions

## 7.1 Conclusion :
The Cake Shop Management System successfully modernizes the traditional bakery business by transitioning the manual ordering process to an automated, web-based platform. The system heavily minimizes manual errors, provides convenient 24/7 ordering capability for consumers, and streamlines an admin's workflow to easily track fulfillment and business health. By utilizing the robust MERN stack alongside secure image asset integrations like Cloudinary, the full-stack application provides an efficient, scalable, reliable, and user-friendly experience catering to both shop owners and end customers seamlessly.

## 7.2 Suggestion :
• The system can be upgraded by integrating a secure payment gateway (e.g., Stripe, PayPal, Razorpay) for direct online payments instead of only providing Cash on Delivery.
• A dedicated mobile application wrapper (such as React Native) version can be developed to provide superior performance and accessibility for Android/iOS users.
• Real-time push notifications or robust SMS/Email alerts can be implemented to dynamically update customers about their order status changes throughout fulfillment tracking.
• 	The admin dashboard could incorporate advanced data analytics, graphical charts, and CSV report export functionalities for superior historical sales trend analysis.
