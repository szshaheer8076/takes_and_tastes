# Takes and Tastes - Complete Setup Guide

## Project Overview

Takes and Tastes is a full-stack food delivery mobile application built with React Native (Expo) for the frontend and Node.js + Express + MySQL (Drizzle ORM) for the backend. The app allows users to browse restaurants, select menu items, manage a shopping cart, and place orders for delivery.

## Technology Stack

### Frontend
- **Framework**: React Native with Expo SDK 54
- **Language**: TypeScript
- **Styling**: NativeWind (Tailwind CSS for React Native)
- **Navigation**: Expo Router
- **State Management**: React Context + useReducer
- **API Client**: tRPC with React Query
- **UI Components**: React Native Paper compatible

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MySQL with Drizzle ORM
- **Authentication**: Manus OAuth (built-in)
- **API**: tRPC
- **Validation**: Zod

## Project Structure

```
takes_and_tastes/
├── app/                           # Frontend (React Native/Expo)
│   ├── (tabs)/                   # Tab-based navigation
│   │   ├── index.tsx             # Home screen
│   │   ├── cart.tsx              # Cart screen
│   │   └── profile.tsx           # Profile screen
│   ├── screens/                  # Screen components
│   │   ├── LoginScreen.tsx
│   │   ├── RegisterScreen.tsx
│   │   ├── HomeScreen.tsx
│   │   ├── RestaurantDetailsScreen.tsx
│   │   ├── CartScreen.tsx
│   │   ├── CheckoutScreen.tsx
│   │   ├── OrderSuccessScreen.tsx
│   │   ├── ProfileScreen.tsx
│   │   └── EditProfileScreen.tsx
│   ├── context/                  # Context providers
│   │   └── CartContext.tsx
│   ├── _layout.tsx               # Root layout
│   ├── restaurant-details.tsx    # Route wrapper
│   ├── checkout.tsx              # Route wrapper
│   ├── order-success.tsx         # Route wrapper
│   └── edit-profile.tsx          # Route wrapper
├── components/                    # Reusable components
│   ├── screen-container.tsx
│   ├── haptic-tab.tsx
│   └── ui/
│       └── icon-symbol.tsx
├── hooks/                         # Custom hooks
│   ├── use-auth.ts
│   ├── use-colors.ts
│   └── use-color-scheme.ts
├── lib/                           # Utilities and clients
│   ├── trpc.ts                   # tRPC client
│   ├── utils.ts
│   └── theme-provider.tsx
├── server/                        # Backend (Express)
│   ├── routers.ts                # tRPC routes
│   ├── db.ts                     # Database queries
│   └── _core/                    # Framework code
├── drizzle/                       # Database schema
│   ├── schema.ts                 # Table definitions
│   └── relations.ts
├── shared/                        # Shared types and constants
│   ├── types.ts
│   └── const.ts
├── app.config.ts                 # Expo configuration
├── package.json                  # Dependencies
├── tailwind.config.js            # Tailwind configuration
├── theme.config.js               # Color tokens
└── design.md                     # Design specifications
```

## Installation & Setup

### Prerequisites

- Node.js 18+ and npm/pnpm
- Expo CLI (`npm install -g expo-cli`)
- MySQL database (local or remote)
- Git

### Step 1: Clone and Install Dependencies

```bash
cd takes_and_tastes
pnpm install
```

### Step 2: Set Up Environment Variables

Create a `.env` file in the project root:

```env
# Database
DATABASE_URL="mysql://user:password@localhost:3306/takes_and_tastes"

# API
API_URL="http://localhost:3000"
EXPO_PUBLIC_API_URL="http://localhost:3000"

# OAuth (if using Manus OAuth)
MANUS_OAUTH_ID="your_oauth_id"
MANUS_OAUTH_SECRET="your_oauth_secret"

# App Configuration
EXPO_PUBLIC_APP_NAME="Takes and Tastes"
EXPO_PUBLIC_APP_SLUG="takes_and_tastes"
```

### Step 3: Set Up Database

1. Create a MySQL database:
```sql
CREATE DATABASE takes_and_tastes;
```

2. Run migrations:
```bash
pnpm db:push
```

This will generate and apply all database migrations from the schema.

### Step 4: Seed Sample Data (Optional)

Create a seed script at `scripts/seed.ts`:

```typescript
import { getDb } from "@/server/db";
import { restaurants, menuItems } from "@/drizzle/schema";

async function seed() {
  const db = await getDb();
  if (!db) {
    console.error("Database not available");
    return;
  }

  // Seed restaurants
  await db.insert(restaurants).values([
    {
      name: "Pizza Palace",
      description: "Authentic Italian pizzas",
      logo: "🍕",
      rating: 45,
      deliveryTime: 30,
      deliveryFee: 50,
      isActive: 1,
    },
    {
      name: "Burger Barn",
      description: "Juicy burgers and fries",
      logo: "🍔",
      rating: 42,
      deliveryTime: 25,
      deliveryFee: 40,
      isActive: 1,
    },
  ]);

  console.log("Seed data inserted successfully!");
}

seed().catch(console.error);
```

Run with: `pnpm tsx scripts/seed.ts`

## Running the Application

### Development Mode

Start both frontend and backend:

```bash
pnpm dev
```

This runs:
- **Frontend**: Expo Metro bundler on http://localhost:8081
- **Backend**: Express server on http://localhost:3000

### Frontend Only

```bash
pnpm dev:metro
```

Access at: http://localhost:8081

### Backend Only

```bash
pnpm dev:server
```

Access at: http://localhost:3000

### Testing on Mobile

1. Install Expo Go on your iOS or Android device
2. Run: `pnpm dev`
3. Scan the QR code displayed in terminal with Expo Go

## API Endpoints

### Authentication
- `POST /api/trpc/auth.me` - Get current user
- `POST /api/trpc/auth.logout` - Logout user

### Restaurants
- `GET /api/trpc/restaurants.list` - Get all restaurants
- `GET /api/trpc/restaurants.getById` - Get restaurant by ID
- `POST /api/trpc/restaurants.create` - Create restaurant (admin)

### Menu Items
- `GET /api/trpc/menuItems.getByRestaurant` - Get menu items by restaurant
- `GET /api/trpc/menuItems.getById` - Get menu item by ID
- `POST /api/trpc/menuItems.create` - Create menu item (admin)

### Orders
- `POST /api/trpc/orders.create` - Create order (protected)
- `GET /api/trpc/orders.list` - Get user orders (protected)
- `GET /api/trpc/orders.getById` - Get order by ID (protected)
- `POST /api/trpc/orders.updateStatus` - Update order status (protected)

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  openId VARCHAR(64) UNIQUE NOT NULL,
  name TEXT,
  email VARCHAR(320),
  loginMethod VARCHAR(64),
  role ENUM('user', 'admin') DEFAULT 'user',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  lastSignedIn TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Restaurants Table
```sql
CREATE TABLE restaurants (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  logo VARCHAR(500),
  rating INT DEFAULT 0,
  deliveryTime INT DEFAULT 30,
  deliveryFee INT DEFAULT 0,
  isActive INT DEFAULT 1,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### Menu Items Table
```sql
CREATE TABLE menuItems (
  id INT PRIMARY KEY AUTO_INCREMENT,
  restaurantId INT NOT NULL,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price INT NOT NULL,
  image VARCHAR(500),
  category VARCHAR(100),
  isAvailable INT DEFAULT 1,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (restaurantId) REFERENCES restaurants(id)
);
```

### Orders Table
```sql
CREATE TABLE orders (
  id INT PRIMARY KEY AUTO_INCREMENT,
  userId INT NOT NULL,
  restaurantId INT NOT NULL,
  items TEXT NOT NULL,
  subtotal INT NOT NULL,
  deliveryFee INT NOT NULL,
  tax INT NOT NULL,
  totalPrice INT NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',
  deliveryAddress TEXT,
  specialInstructions TEXT,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id),
  FOREIGN KEY (restaurantId) REFERENCES restaurants(id)
);
```

## Key Features Implemented

### Frontend Features
- **User Authentication**: Manus OAuth integration with SecureStore token persistence
- **Restaurant Browsing**: Search, filter, and view restaurant details
- **Menu Management**: Browse menu items by category
- **Shopping Cart**: Add/remove items, update quantities, calculate totals
- **Order Placement**: Checkout with delivery address and special instructions
- **Order History**: View past orders and order status
- **User Profile**: View and edit user information
- **Responsive Design**: Mobile-first design following iOS HIG

### Backend Features
- **RESTful API**: tRPC-based API with type safety
- **Authentication**: Manus OAuth with protected routes
- **Database**: MySQL with Drizzle ORM for type-safe queries
- **Validation**: Zod schemas for input validation
- **Error Handling**: Comprehensive error handling and logging

## Customization Guide

### Changing Colors

Edit `theme.config.js`:

```javascript
const themeColors = {
  primary: { light: '#FF6B35', dark: '#FF6B35' },
  background: { light: '#ffffff', dark: '#151718' },
  // ... other colors
};
```

### Adding New Screens

1. Create screen component in `app/screens/`
2. Create route file in `app/` directory
3. Add route to `app/_layout.tsx` Stack

### Adding New API Routes

1. Add database functions to `server/db.ts`
2. Add tRPC procedures to `server/routers.ts`
3. Use in frontend with `trpc.yourRoute.useQuery()` or `.useMutation()`

## Deployment

### Frontend (Expo)

1. Build for iOS:
```bash
eas build --platform ios
```

2. Build for Android:
```bash
eas build --platform android
```

3. Submit to app stores:
```bash
eas submit
```

### Backend

1. Build:
```bash
pnpm build
```

2. Deploy to hosting (Heroku, AWS, DigitalOcean, etc.):
```bash
pnpm start
```

## Troubleshooting

### Database Connection Issues
- Verify DATABASE_URL is correct
- Check MySQL server is running
- Ensure database exists

### Metro Bundler Errors
- Clear cache: `pnpm dev --reset-cache`
- Delete node_modules: `rm -rf node_modules && pnpm install`

### TypeScript Errors
- Run type check: `pnpm check`
- Regenerate types: `pnpm db:push`

### API Connection Issues
- Verify backend is running on correct port
- Check EXPO_PUBLIC_API_URL matches backend URL
- Review browser console for CORS errors

## Testing

Run tests with:
```bash
pnpm test
```

## Contributing

1. Create a feature branch
2. Make changes and test thoroughly
3. Submit pull request with description

## License

MIT

## Support

For issues and questions, please refer to the documentation or create an issue in the repository.
