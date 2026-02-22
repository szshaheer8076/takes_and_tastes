# Takes and Tastes - Mobile App Design

## Overview
Takes and Tastes is a food delivery application similar to Foodpanda, enabling users to browse restaurants, select menu items, manage a shopping cart, and place orders for delivery.

## Screen List

1. **Authentication Screens**
   - Login Screen
   - Register Screen

2. **Main Navigation Screens**
   - Home Screen (Tab)
   - Restaurant Details Screen
   - Cart Screen (Tab)
   - Profile Screen (Tab)

3. **Secondary Screens**
   - Checkout Screen (Modal/Stack)
   - Order History Screen
   - Order Success Screen
   - Edit Profile Screen

## Primary Content and Functionality

### Login Screen
- Email/phone input field
- Password input field
- "Login" button
- "Don't have an account? Register" link
- Error message display
- Loading state

### Register Screen
- Full name input field
- Email input field
- Password input field
- Confirm password input field
- "Register" button
- "Already have an account? Login" link
- Error message display
- Loading state

### Home Screen
- User location display (top)
- Search bar for restaurants/dishes
- Carousel banner (promotional)
- "Categories" horizontal scroll list
- "Popular Restaurants" section
- Restaurant cards showing:
  - Restaurant logo/image
  - Restaurant name
  - Delivery time (e.g., "30 mins")
  - Rating (e.g., "4.5 ⭐")
  - Delivery fee
- Pull-to-refresh functionality

### Restaurant Details Screen
- Restaurant header (logo, name, rating, delivery info)
- Menu categories (horizontal tabs)
- Menu items list showing:
  - Item image
  - Item name
  - Item description
  - Item price
  - "Add to Cart" button
- Sticky cart button at bottom (shows item count and total)

### Cart Screen
- Empty cart state (with "Continue Shopping" button)
- Cart items list showing:
  - Item image
  - Item name
  - Item price
  - Quantity controls (-, quantity, +)
  - Delete button
- Subtotal, delivery fee, tax, total calculations
- "Proceed to Checkout" button

### Checkout Screen
- Order summary (items, quantities, prices)
- Delivery address display
- Payment method selection (Cash on Delivery)
- Special instructions text field
- "Place Order" button
- Loading state during submission

### Order Success Screen
- Success message/icon
- Order ID display
- Estimated delivery time
- Order details summary
- "Track Order" button
- "Back to Home" button

### Profile Screen
- User information display (name, email, phone)
- "Edit Profile" button
- "Order History" button
- "Logout" button

### Order History Screen
- List of past orders showing:
  - Order ID
  - Order date
  - Restaurant name
  - Total amount
  - Order status
- Tap to view order details

### Edit Profile Screen
- Full name input field
- Email input field
- Phone number input field
- "Save Changes" button
- Loading state

## Key User Flows

### User Registration & Login Flow
1. User opens app → sees Login screen
2. User taps "Register" → Register screen
3. User enters details → taps "Register"
4. Backend validates → creates account
5. Auto-login or redirect to Login screen
6. User logs in → Home screen

### Restaurant Browsing Flow
1. User on Home screen → views restaurant list
2. User taps restaurant card → Restaurant Details screen
3. User views menu items by category
4. User taps "Add to Cart" → item added, count updates
5. User taps cart button → Cart screen

### Order Placement Flow
1. User on Cart screen with items
2. User taps "Proceed to Checkout" → Checkout screen
3. User reviews order summary
4. User taps "Place Order" → API call
5. Backend creates order → Order Success screen
6. User sees order confirmation with ID

### Order History Flow
1. User on Profile screen
2. User taps "Order History" → Order History screen
3. User views list of past orders
4. User taps order → order details (optional detail screen)

## Color Choices

| Element | Color | Hex | Usage |
|---------|-------|-----|-------|
| Primary | Orange | #FF6B35 | Buttons, accents, highlights |
| Secondary | Dark Gray | #2C3E50 | Text, headers |
| Background | White | #FFFFFF | Screen backgrounds |
| Surface | Light Gray | #F5F5F5 | Cards, surfaces |
| Success | Green | #27AE60 | Success states, checkmarks |
| Warning | Yellow | #F39C12 | Warnings, alerts |
| Error | Red | #E74C3C | Errors, destructive actions |
| Border | Light Gray | #ECEFF1 | Borders, dividers |
| Muted | Medium Gray | #95A5A6 | Secondary text, hints |

## Navigation Structure

```
Root
├── Auth Stack (if not logged in)
│   ├── Login
│   └── Register
└── App Stack (if logged in)
    ├── Tabs
    │   ├── Home
    │   │   └── Restaurant Details (Stack)
    │   ├── Cart
    │   │   └── Checkout (Modal)
    │   └── Profile
    │       ├── Order History
    │       └── Edit Profile
    └── Order Success (Modal)
```

## Design Principles

1. **Mobile-First**: All layouts optimized for portrait orientation (9:16)
2. **One-Handed Usage**: Interactive elements positioned for thumb reach
3. **iOS-Aligned**: Follows Apple Human Interface Guidelines
4. **Clear Hierarchy**: Important actions prominent, secondary actions secondary
5. **Feedback**: User actions provide immediate visual feedback
6. **Accessibility**: Sufficient contrast, readable text sizes, clear labels
