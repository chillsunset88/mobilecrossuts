# Quick Start Guide - U-Shop

## 🎯 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager
- Expo CLI (will be installed via npm)

### Installation & Running

**1. Navigate to the project directory:**
```bash
cd c:\mobilecross\utsmc
```

**2. Install dependencies:**
```bash
npm install
```

**3. Start the development server:**
```bash
npm start
```

**4. Choose your platform:**
- Press `a` → Open in Android emulator
- Press `i` → Open in iOS simulator  
- Press `w` → Open in web browser

### Available Commands

```bash
# Start development server
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios

# Run on Web
npm run web

# Run linting
npm run lint

# Reset project
npm run reset-project
```

---

## 🗺️ App Navigation Map

```
Home Screen (Main)
├── Sidebar Menu
│   ├── Wishlist
│   ├── History
│   ├── Profile
│   └── Dark Theme Toggle
├── Cart Icon (Top Right)
│   └── Cart Page
└── Product Cards
    ├── Add to Cart (+)
    └── Add to Wishlist (★)

Cart Page
├── Quantity Management
├── Checkout Button
└── Continue Shopping

Wishlist Page
├── Swipeable Items
├── Delete Action
└── Add to Cart

History Page
├── Search/Filter by ID
├── Transaction List
└── Detail Button → History Detail Page

History Detail Page
├── Transaction Info
├── Products List
├── Price Breakdown
└── Back to History

Profile Page
├── User Info
├── Wishlist Link
├── History Link
└── About Section
```

---

## 🎮 Key Features to Try

### **Test the Features:**

1. **Add to Cart**
   - Click the "+" button on any product
   - Watch the cart badge update in navbar
   - Navigate to cart to see items

2. **Wishlist**
   - Click the star icon to add products
   - Star turns gold when added
   - Go to Wishlist page via sidebar
   - Swipe left to delete or "Add to Cart"

3. **Checkout**
   - Add items to cart
   - Go to Cart page
   - Click "Checkout" button
   - See transaction ID in alert
   - Check History page for transaction

4. **Search History**
   - Go to History page
   - Type in search box to filter by Transaction ID
   - Try searching by letters or numbers

5. **Dark Theme**
   - Open sidebar (hamburger menu)
   - Toggle "Dark Theme" switch
   - All colors change instantly

6. **View Details**
   - Go to History page
   - Click "Detail" on any transaction
   - See all products and prices
   - Go back to History list

---

## 📱 Tested Scenarios

✅ Add multiple items to cart  
✅ Update quantities in cart  
✅ Remove item when quantity = 0  
✅ Complete checkout process  
✅ Search transaction history  
✅ Swipe wishlist items  
✅ Switch between light/dark theme  
✅ View transaction details  
✅ Navigate between all pages  

---

## 🐛 Troubleshooting

**Problem**: App won't start
- **Solution**: Run `npm install` again and clear cache: `npm start -- --reset-cache`

**Problem**: Emulator/Simulator won't connect
- **Solution**: Make sure your device/emulator is running before pressing the key

**Problem**: Linting errors
- **Solution**: Run `npm run lint` to see issues, they should auto-fix

**Problem**: Navigation not working
- **Solution**: Ensure you're on the Home screen first, then use sidebar menu

---

## 📚 File Guide

| File | Purpose |
|------|---------|
| `app/(tabs)/index.tsx` | Home page with featured slider |
| `app/cart.tsx` | Shopping cart management |
| `app/wishlist.tsx` | Wishlist with swipeable items |
| `app/history.tsx` | Transaction history with filter |
| `app/profile.tsx` | User profile page |
| `context/CartContext.tsx` | Cart state management |
| `context/WishlistContext.tsx` | Wishlist state management |
| `context/HistoryContext.tsx` | Transaction history state |
| `components/sidebar.tsx` | Navigation drawer |
| `data/products.ts` | Product catalog |

---

## 🎨 Customization

### Change App Name
Edit `app.json` - change the `name` and `displayName` fields

### Add More Products
Edit `data/products.ts` - add to PRODUCTS array

### Change Colors
Edit `constants/theme.ts` - modify Colors object

### Change Profile Data
Edit `app/profile.tsx` - update PROFILE_DATA object

---

## ✅ Validation

Run these commands to validate:

```bash
# Check for linting issues
npm run lint

# TypeScript type checking (built into Expo)
npm start
```

---

## 📝 Notes

- **Cart Data**: Persists during app session (resets on app restart)
- **Wishlist Data**: Persists during app session (resets on app restart)
- **History Data**: Persists during app session (resets on app restart)
- **Theme**: Persists during app session (resets on app restart)

For persistent storage, integrate:
- AsyncStorage (for offline storage)
- Firebase Firestore (for cloud storage)

---

## 🎉 You're Ready!

The U-Shop application is fully functional and ready to use. Start by:
1. Running `npm start`
2. Opening on your preferred platform
3. Exploring all features
4. Testing different interactions
5. Switching themes
6. Creating transactions and checking history

Enjoy! 🎊

