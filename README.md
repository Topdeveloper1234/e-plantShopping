# Paradise Nursery Shopping Application

**Paradise Nursery** is an online plant shop built with React and Redux Toolkit. Customers can browse houseplants, add them to a shopping cart and manage their order before checkout.

## About the project

Paradise Nursery brings nature closer to you with a hand-picked collection of houseplants that make your space more beautiful and your air healthier. This single-page shopping application was built as the final project for the course.

## Features

- **Landing page** with a full background image, the company name, an About Us section and a **Get Started** button
- **Product listing page** with 18 houseplants grouped into three categories:
  - Air Purifying Plants
  - Aromatic Fragrant Plants
  - Insect Repellent Plants
- Each plant shows a thumbnail, name, description and price
- **Add to Cart** buttons that add the plant to the cart, disable after adding, and update the cart icon count
- **Navbar** on the product and cart pages with links to Home, Plants and Cart
- **Shopping cart page** that shows:
  - Thumbnail, name and unit price for each plant
  - Increase and decrease quantity buttons
  - Subtotal for each plant and the total cart amount
  - Delete button for each plant
  - Checkout button (Coming Soon) and Continue Shopping button

## Tech stack

- React (Vite)
- Redux Toolkit and React Redux for cart state
- CSS
- GitHub Pages for deployment

## Project structure

```
src/
  App.jsx          Landing page and page switching
  App.css          Landing page styles and background image
  AboutUs.jsx      Company information
  ProductList.jsx  Plant listing, navbar and cart icon
  CartItem.jsx     Shopping cart page
  CartSlice.jsx    Redux slice: addItem, removeItem, updateQuantity
  store.js         Redux store
```

## Run locally

```bash
npm install
npm run dev
```

## Deploy

```bash
npm run deploy
```
