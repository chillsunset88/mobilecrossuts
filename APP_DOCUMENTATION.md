# U-Shop - E-Commerce React Native App

## Overview

U-Shop is a mobile e-commerce application built with React Native and Expo. It features a modern shopping experience with product browsing, wishlist management, shopping cart, transaction history, and user profile management.

## Technology Stack

- **Framework**: React Native with Expo Router
- **Language**: TypeScript
- **State Management**: React Context API
- **UI Components**: React Native
- **Navigation**: Expo Router
- **Carousel**: react-native-snap-carousel
- **Swipeable**: react-native-gesture-handler & react-native-swipeable-row

## Project Structure

```
utsmc/
├── app/
│   ├── (tabs)/
│   │   ├── index.tsx       # Home page with featured slider and product grid
│   │   ├── explore.tsx     # Placeholder Explore page
│   │   └── _layout.tsx     # Tab navigation layout
│   ├── cart.tsx            # Shopping cart page with quantity management
│   ├── wishlist.tsx        # Wishlist page with swipeable items
│   ├── history.tsx         # Transaction history with search/filter
│   ├── history-detail.tsx  # Detailed view of a single transaction
│   ├── profile.tsx         # User profile page
│   ├── modal.tsx           # Modal component
│   └── _layout.tsx         # Root layout with providers
├── context/
│   ├── CartContext.tsx      # Shopping cart state management
│   ├── WishlistContext.tsx  # Wishlist state management
│   ├── HistoryContext.tsx   # Transaction history management
│   ├── ThemeContext.tsx     # Dark/Light theme management
│   └── Providers.tsx        # Combined context providers
├── components/
│   ├── featured-slider.tsx  # Product carousel slider
│   ├── product-card.tsx     # Individual product card component
│   ├── sidebar.tsx          # Navigation sidebar drawer
│   ├── themed-text.tsx      # Text component with theme support
│   ├── themed-view.tsx      # View component with theme support
│   └── ui/                  # Other UI components
├── data/
│   └── products.ts          # Product catalog data
├── types/
│   └── index.ts             # TypeScript type definitions
└── hooks/
    ├── use-color-scheme.ts
    └── use-theme-color.ts
```

## Feature Implementation

### 1. Home Page
- **Featured Slider**: Displays top products in an auto-rotating carousel (minimum 5 products)
- **Product Grid**: Shows 6+ products in a responsive grid layout
- **Product Cards**: Each card features:
  - Product image
  - Product name and price
  - Star icon to add to Wishlist
  - Plus button to add to Cart
  - Visual feedback for wishlist status (gold star when added)

### 2. Navigation & Global UI
- **Sidebar Navigation**: Slide-out menu with links to:
  - Wishlist
  - History
  - Profile
  - Dark Theme toggle
- **Navbar**: 
  - Menu button (hamburger) to open sidebar
  - App title (U-Shop)
  - Cart icon with badge showing number of items
  - Sticky header that's always visible

### 3. Context Providers

#### CartContext
- Manages shopping cart items
- Functions: `addToCart()`, `removeFromCart()`, `updateQuantity()`, `clearCart()`, `getTotalPrice()`, `getTotalItems()`

#### WishlistContext
- Manages wishlist items
- Functions: `addToWishlist()`, `removeFromWishlist()`, `isInWishlist()`

#### HistoryContext
- Manages transaction history
- Generates unique 6-character transaction IDs (3 letters + 3 numbers)
- Functions: `addTransaction()`, `getTransactionById()`, `getFilteredTransactions()`

#### ThemeContext
- Manages dark/light theme state
- Functions: `toggleTheme()`, `isDarkMode` property

### 4. Wishlist Page
- **Swipeable Items**: Each product can be swiped to reveal actions
- **Left Slide**: Displays delete option (red background)
- **Actions**:
  - Swipe to delete from wishlist
  - "Add to Cart" button to move item to shopping cart
- **Empty State**: Shows message when wishlist is empty with CTA to start shopping

### 5. Cart Page
- **Item Display**: Shows all products in cart with details
- **Quantity Management**:
  - Decrease button (-) to reduce quantity
  - Increase button (+) to add more quantity
  - Auto-remove when quantity reaches 0
- **Price Calculation**: Real-time total price based on quantities
- **Checkout Button**: 
  - Creates transaction record
  - Generates transaction ID
  - Clears cart
  - Navigates to History page
- **Empty State**: Shows message with CTA to continue shopping

### 6. History Page
- **Transaction List**: Displays all completed transactions
- **Transaction Cards** showing:
  - Transaction ID (Code)
  - Date and time
  - Number of items purchased
  - Total price
  - Detail button
- **Search/Filter**: 
  - Search box to filter by Transaction ID
  - Real-time filtering as user types
  - Clear button to reset search
- **Detail Navigation**: Tap any transaction to view details

### 7. History Detail Page
- **Transaction Info**:
  - Transaction ID
  - Date and time
  - Number of items
- **Product List**:
  - Product name
  - Category
  - Quantity purchased
  - Unit price
  - Item total
- **Summary**:
  - Subtotal
  - Total price
- **Navigation**: Back button to return to History list

### 8. Profile Page
- **Profile Section**:
  - Profile picture
  - Student name
  - Student ID (NIM)
- **Menu Options**:
  - Wishlist link
  - History link
  - Logout button (placeholder)
- **About Section**:
  - App description
  - Version number
- **Design**: Clean, minimal design with proper spacing

## State Management Flow

```
User Action (add to cart) 
  → CartContext updated 
  → Component re-renders 
  → Cart badge count updates
  
User Checkout 
  → Cart items checked 
  → Transaction ID generated 
  → HistoryContext updated 
  → Cart cleared 
  → Navigate to History
```

## Dark Theme Implementation

- Theme toggle in sidebar
- Global theme management via ThemeContext
- Automatic application to all themed components
- Adapts colors for light and dark modes
- Persistent styling across all pages

## Key Features Implemented

✅ **Responsive Design**: Works on different screen sizes
✅ **Real-time Updates**: Cart badge updates instantly
✅ **Smooth Navigation**: Animated transitions between pages
✅ **Data Persistence**: Context state management
✅ **Search Functionality**: Filter transactions by ID
✅ **Gesture Support**: Swipeable wishlist items
✅ **Carousel**: Auto-rotating product slider
✅ **Dark Mode**: Toggle to switch theme
✅ **Clean UI**: Modern, user-friendly interface
✅ **Error Handling**: Empty states and error messages

## Running the App

```bash
# Install dependencies
npm install

# Start development server
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios

# Run on Web
npm run web

# Lint code
npm run lint
```

## TypeScript Types

All data structures are properly typed in `types/index.ts`:
- `Product`: Product information
- `CartItem`: Product with quantity
- `WishlistItem`: Product in wishlist
- `Transaction`: Order transaction record
- `User`: User profile information

## Component Architecture

### Themed Components
- `ThemedText`: Text with theme-aware styling
- `ThemedView`: Container with theme-aware background and text colors

### Feature Components
- `FeaturedSlider`: Carousel displaying featured products
- `ProductCard`: Reusable product display card
- `Sidebar`: Navigation drawer with theme toggle

## Product Data

The app includes sample product data with:
- 6+ products
- Product IDs, names, prices, images, categories
- Placeholder images using service

## Future Enhancements

- User authentication
- Real backend integration
- Payment gateway integration
- Product reviews and ratings
- Wishlist persistence
- Cart persistence
- Push notifications
- Order tracking

---

**Version**: 1.0.0  
**Created**: 2026  
**Tech Stack**: React Native, TypeScript, Expo Router, Context API
