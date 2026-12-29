# PixelMart – Digital Marketplace

PixelMart is a modern and responsive digital marketplace where users can explore and purchase digital products, creators can sell their products, and administrators can manage the entire platform.

Built with Next.js, React, TypeScript, and Tailwind CSS, PixelMart provides a user-friendly shopping experience with role-based dashboards and secure Stripe Checkout integration.

## ✨ Features

### 👤 User Features
- User registration and login.
- Google Authentication.
- User profile management.
- Responsive navigation.
- Light and Dark theme.
- Product browsing and searching.
- Product details.
- Shopping cart management.
- Secure checkout.
- Stripe payment integration.
- Order history and tracking.
- Toast notifications.

### 🛍️ Buyer Dashboard
- Buyer dashboard overview.
- Manage orders.
- View order details.
- Manage wishlist.
- Track purchases.
- Manage profile.

### 🏪 Seller Dashboard
- Seller dashboard overview.
- Add new products.
- Manage products.
- Update product information.
- Manage customer orders.
- Track sales and earnings.
- Manage seller profile.

### 🛡️ Admin Dashboard
- Admin dashboard overview.
- Manage users.
- Manage products.
- Manage orders.
- Manage payments.
- Monitor transactions.
- Manage platform activities.

### 🚀 Additional Features
- Fully responsive design.
- Modern UI with Tailwind CSS.
- Role-based dashboard navigation.
- Protected dashboard routes.
- Stripe-hosted Checkout.
- Backend payment verification.
- Loading states and error handling.
- Toast notifications using Sonner.

## 🛠️ Technologies Used

### Frontend
- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- shadcn/ui
- Base UI
- Lucide React
- TanStack React Query
- Sonner
- React OAuth Google
- Stripe.js
- React Stripe.js
- Next Themes

### Development Tools
- Node.js
- npm
- ESLint
- Git
- GitHub

## 📁 Project Structure

```text
pixelmart-client/
├── public/
├── src/
│   ├── app/
│   │   ├── about/
│   │   ├── become-seller/
│   │   ├── cart/
│   │   ├── checkout/
│   │   ├── contact/
│   │   ├── creators/
│   │   ├── dashboard/
│   │   │   ├── admin/
│   │   │   ├── buyer/
│   │   │   └── seller/
│   │   ├── explore/
│   │   ├── login/
│   │   ├── payment/
│   │   ├── profile/
│   │   ├── register/
│   │   ├── terms/
│   │   └── unauthorized/
│   ├── components/
│   ├── context/
│   ├── data/
│   ├── hooks/
│   ├── lib/
│   ├── providers/
│   └── services/
├── .env.local
├── package.json
├── tsconfig.json
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js 20.9 or later
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/aynan-codes/pixelmart-client.git
```

### 2. Navigate to the Project Directory

```bash
cd pixelmart-client
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the project root directory.

Add the following variables:

```env
# Backend API
NEXT_PUBLIC_API_URL=http://localhost:5000/api

# Stripe Publishable Key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key

# Google OAuth
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_google_client_id
```

Replace the placeholder values with your own configuration.

**Important:** Never expose secret API keys or private credentials in frontend environment variables.

### 5. Run the Development Server

```bash
npm run dev
```

Open your browser and visit:

http://localhost:3000

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run start` | Starts the production server |
| `npm run lint` | Runs ESLint |

## 💳 Payment Integration

PixelMart uses Stripe Checkout for secure payment processing.

### Payment Workflow

1. Buyer places an order.
2. Frontend requests a Checkout Session from the backend.
3. Backend creates a Stripe Checkout Session.
4. Buyer is redirected to Stripe-hosted Checkout.
5. Stripe processes the payment.
6. Backend verifies the payment.
7. The order is marked as paid only after successful verification.

Stripe Test Mode can be used during development.

## 🔗 Backend Integration

The frontend communicates with the PixelMart backend through REST APIs.

The backend handles:

- Authentication and authorization.
- User management.
- Product management.
- Order management.
- Payment processing.
- Stripe webhook verification.
- Notifications.
- Database operations.

Make sure the backend server is running before using the application.

## 📱 Responsive Design

PixelMart is designed to work across:

- Desktop computers
- Tablets
- Mobile devices

## 👨‍💻 Author

**Abu Baten Mohammad Aynan**

- GitHub: [aynan-codes](https://github.com/aynan-codes)

## 📄 License

This project is developed for educational and portfolio purposes.