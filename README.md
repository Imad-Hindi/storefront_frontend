# MyStore

A professional Angular e-commerce storefront frontend that integrates with a Node.js/Express Storefront Backend API. MyStore provides a complete shopping experience — browse products, manage a cart, checkout, and view order confirmations.


## Features

- **Product Catalog** — Browse products in a responsive grid with search and category filtering
- **Product Details** — View full product information with quantity selection
- **Shopping Cart** — Add, remove, and update item quantities with reactive total calculation
- **Checkout** — Validated checkout form (name, address, credit card) embedded in cart page
- **Order Confirmation** — Success page with customer name and order total
- **Cart Badge** — Reactive cart item count in the navigation header
- **Persistent Cart** — Cart state saved to `localStorage`
- **Toast Notifications** — Success/error feedback when adding items or submitting orders
- **Loading States** — Skeleton loaders while products fetch

## Tech Stack

| Technology        |                     Purpose                     |
|-------------------|-------------------------------------------------| 
| Angular 16        | Frontend framework (NgModule architecture)      | 
| TypeScript        | Strongly typed application logic                | 
| RxJS              | Reactive state management with BehaviorSubject  | 
| Angular Router    | SPA navigation                                  | 
| Angular Forms     | Template-driven forms with validation           | 
| HttpClient        | REST API integration                            | 
| SCSS              | Component and global styling                    | 

## Prerequisites

- [Node.js](https://nodejs.org/) (v16+ recommended)
- [npm](https://www.npmjs.com/)

## Installation

```bash
git clone <repository-url>
cd mystore
npm install
```

## Running the Application

### Development Server

```bash
ng serve
```

Navigate to `http://localhost:4200/`. The app reloads automatically on source changes.


## Folder Structure

```
src/
├── app/
│   ├── components/
│   │   ├── cart/             # Cart page with embedded checkout
│   │   ├── cart-badge/       # Reactive cart count badge
│   │   ├── cart-item/        # Individual cart item (@Input/@Output)
│   │   ├── checkout/         # Standalone checkout page
│   │   ├── checkout-form/    # Validated checkout form
│   │   ├── footer/           # Application footer
│   │   ├── header/           # Navigation header with cart badge
│   │   ├── order-success/    # Order confirmation page
│   │   ├── product-card/     # Reusable product card (@Input/@Output)
│   │   ├── product-details/  # Single product view
│   │   ├── product-list/     # Product grid with search/filter
│   ├── models/               # TypeScript interfaces
│   ├── services/             # API and state services
│   ├── app-routing.module.ts
│   ├── app.module.ts
│   └── app.component.*
├── assets/                   # Static assets
└── styles.scss               # Global styles
```

## Routing

|      Route       |        Component        |        Description       |
|------------------|-------------------------|--------------------------|
| `/products`      | ProductListComponent    | Default landing page     |
| `/products/:id`  | ProductDetailsComponent | Product detail view      |
| `/cart`          | CartComponent           | Cart with checkout form  |
| `/checkout`      | CheckoutComponent       | Standalone checkout      |
| `/success`       | OrderSuccessComponent   | Order confirmation       |

## Available Scripts

|     Command     | Description               |
|-----------------|---------------------------|
| `npm start`     | Start development server  |
| `npm run build` | Build for production      |
| `npm run watch` | Build with watch mode     |
| `npm test`      | Run unit tests            |

## Architecture

### State Management

- **CartService** uses `BehaviorSubject` to share cart state across components
- Cart badge, totals, and item lists update reactively via RxJS observables
- Cart persists to `localStorage` for session continuity

### Component Communication

- **Parent → Child**: `@Input()` decorators pass product and cart data
- **Child → Parent**: `@Output()` + `EventEmitter` for add-to-cart, quantity changes, and removals
- **Sibling components**: Shared services (CartService, ToastService)


### Checkout Flow

1. User adds products to cart from product list or details page
2. User navigates to `/cart` and fills out the checkout form
3. On submit, `OrderService` creates an order and adds cart products via API
4. Cart is cleared and user is redirected to `/success` with order confirmation

## Screenshots

Place screenshots in `docs/screenshots/`:

- `product-list.png` — Product grid page
- `product-details.png` — Product detail page
- `cart.png` — Shopping cart with checkout form
- `order-success.png` — Order confirmation page

## License
This project uses the ISC license.