# Takes and Tastes - Project TODO

## Backend Setup
- [x] Create backend directory structure
- [x] Initialize backend package.json with dependencies
- [x] Create MongoDB connection configuration
- [x] Set up environment variables (.env.example)

## Backend Models
- [x] Create User model (name, email, password, phone, address)
- [x] Create Restaurant model (name, logo, rating, deliveryTime, deliveryFee)
- [x] Create MenuItem model (name, description, price, image, category, restaurantId)
- [x] Create Order model (userId, restaurantId, items, totalPrice, status, createdAt)

## Backend Authentication
- [x] Create JWT authentication middleware
- [x] Implement password hashing with bcrypt
- [x] Create user registration endpoint
- [x] Create user login endpoint
- [x] Create user profile endpoint
- [x] Create update profile endpoint

## Backend Restaurants & Menu
- [x] Create get all restaurants endpoint
- [x] Create get single restaurant endpoint
- [x] Create get restaurant menu items endpoint
- [ ] Seed sample restaurant data
- [ ] Seed sample menu items data

## Backend Orders
- [x] Create create order endpoint
- [x] Create get user orders endpoint
- [x] Create get order details endpoint
- [x] Implement order status management

## Backend Server Setup
- [x] Create Express server configuration
- [x] Set up CORS
- [x] Set up error handling middleware
- [x] Create server entry point (server.js)
- [x] Add environment variable validation

## Frontend Authentication
- [x] Create AuthContext for state management
- [x] Create Login screen
- [x] Create Register screen
- [x] Implement JWT token storage with SecureStore
- [x] Create authentication API service
- [x] Implement persistent session

## Frontend Navigation
- [x] Create AppNavigator with conditional auth/app stacks
- [x] Set up tab navigation (Home, Cart, Profile)
- [x] Create stack navigation for restaurant details
- [x] Create modal navigation for checkout and order success

## Frontend Home Screen
- [x] Create Home screen component
- [x] Implement user location display
- [x] Create search bar component
- [x] Create carousel banner component
- [x] Create restaurant categories list
- [x] Create restaurant cards component
- [x] Implement restaurant list fetching
- [x] Add pull-to-refresh functionality

## Frontend Restaurant Details
- [x] Create Restaurant Details screen
- [x] Display restaurant information (logo, name, rating, delivery time)
- [x] Create menu categories tabs
- [x] Create menu items list
- [x] Create add to cart functionality
- [x] Display sticky cart button

## Frontend Cart Management
- [x] Create CartContext for cart state management
- [x] Create Cart screen component
- [x] Display cart items with quantities
- [x] Implement increase/decrease quantity
- [x] Implement remove item from cart
- [x] Calculate totals (subtotal, tax, delivery fee)
- [x] Handle empty cart state

## Frontend Checkout
- [x] Create Checkout screen component
- [x] Display order summary
- [x] Display delivery address
- [x] Create payment method selection
- [x] Create special instructions field
- [x] Implement place order functionality
- [x] Handle order submission loading state

## Frontend Order Management
- [x] Create Order Success screen
- [x] Create Order History screen
- [x] Create order details display
- [x] Implement order history fetching

## Frontend Profile
- [x] Create Profile screen component
- [x] Display user information
- [x] Create Edit Profile screen
- [x] Implement profile update functionality
- [x] Create logout functionality

## Frontend API Integration
- [x] Create API service layer (axios instance)
- [x] Create authentication API calls
- [x] Create restaurant API calls
- [x] Create order API calls
- [x] Create user profile API calls
- [x] Implement error handling

## Frontend UI Components
- [x] Create reusable button component
- [x] Create input field component
- [x] Create loading spinner component
- [x] Create error message component
- [x] Create restaurant card component
- [x] Create menu item card component
- [x] Create cart item component

## Testing & Validation
- [ ] Test user registration flow
- [ ] Test user login flow
- [ ] Test restaurant browsing
- [ ] Test add to cart functionality
- [ ] Test checkout flow
- [ ] Test order placement
- [ ] Test order history
- [ ] Test profile management

## Deployment & Documentation
- [ ] Create README with setup instructions
- [ ] Create environment variables documentation
- [ ] Create API documentation
- [ ] Package application for distribution
- [ ] Create deployment guide
