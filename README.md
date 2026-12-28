# 🔧 FixMate — Repair Service Marketplace

FixMate is a modern repair service marketplace where customers can find trusted technicians, explore repair services, and book professional repair services. Technicians can manage their services and booking requests, while administrators can manage users, services, and all booking activities.

The platform aims to make repair services easier, faster, and more accessible.

## 🌐 Project Overview

FixMate connects customers with professional technicians for different types of repair services, including smartphones, laptops, air conditioners, refrigerators, televisions, washing machines, and electrical equipment.

### Key Features

- User registration and authentication
- Role-based dashboards for customers, technicians, and administrators
- Browse and search repair services
- Filter services by category and service mode
- View detailed service information
- Book repair services
- Customer booking management
- Technician service management
- Technician booking request management
- Admin user management
- Admin service management
- Admin booking request monitoring
- Profile management with profile image upload
- Secure payment integration with Stripe

## 🛠️ Technology Stack

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Lucide React
- Next.js App Router

### Backend
- Node.js
- Express.js
- MongoDB
- JSON Web Token (JWT)
- REST API

### Third-Party Services
- **ImgBB:** Profile and service image hosting
- **Stripe:** Online payment integration

## 👥 User Roles

### 1. Customer
- Create an account and log in.
- Browse available repair services.
- Search and filter services.
- View service details and technician information.
- Book a repair service.
- View and manage booking requests.
- Contact technicians.

### 2. Technician
- Manage technician profile.
- Add new repair services.
- Edit and manage existing services.
- View booking requests from customers.
- Search and filter booking requests.
- Contact customers.
- Track booking statuses.

### 3. Administrator
- Access the admin dashboard.
- View platform statistics.
- Manage all registered users.
- View and manage repair services.
- Monitor all customer booking requests.
- Review platform activities.

## 📂 Frontend Project Structure

```text
fixmate/
├── public/
│
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── signin/
│   │   │   ├── signup/
│   │   │   └── forgot-password/
│   │   │
│   │   ├── dashboard/
│   │   │   ├── admin/
│   │   │   │   ├── page.tsx
│   │   │   │   ├── users/
│   │   │   │   ├── services/
│   │   │   │   └── requests/
│   │   │   │
│   │   │   ├── customer/
│   │   │   │   └── bookings/
│   │   │   │
│   │   │   └── technician/
│   │   │       ├── requests/
│   │   │       └── services/
│   │   │
│   │   ├── services/
│   │   │   ├── page.tsx
│   │   │   └── [id]/
│   │   │
│   │   ├── about/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   │
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   ├── services/
│   │   └── dashboard/
│   │       ├── admin/
│   │       ├── customer/
│   │       └── technician/
│   │
│   ├── lib/
│   └── types/
│
├── .env.local
├── next.config.ts
├── package.json
└── README.md
```

*The structure above is a suggested overview; adjust folder names to match your actual repository.*

## ⚙️ Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js (18.18 or newer recommended)
- npm
- MongoDB database
- Git

### 1. Clone the Repository

```bash
git clone git@github.com:shakhawat06/fixmate.git
cd fixmate
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the frontend project root.

```env
NEXT_PUBLIC_API_URL=http://localhost:8000

NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
```

Replace the values with your actual configuration.

Keep secret keys and sensitive credentials on the backend. Never expose your Stripe secret key or JWT secret through a `NEXT_PUBLIC_` variable.

### 4. Start the Development Server

```bash
npm run dev
```

Open your browser:

```text
http://localhost:3000
```

### 5. Build for Production

```bash
npm run build
npm start
```

## 🔐 Authentication and Authorization

FixMate uses JWT-based authentication on the backend.

The application supports three user roles:

| Role | Access |
|---|---|
| Customer | Browse services and manage bookings |
| Technician | Manage services and booking requests |
| Admin | Manage users, services, and all bookings |

Protected backend endpoints must validate the JWT and verify the user's role before allowing access.

## 🗄️ Main Data Models

### User

| Field | Type |
|---|---|
| `_id` | ObjectId |
| `name` | String |
| `email` | String |
| `image` | String |
| `role` | customer / technician / admin |
| `phone` | String |
| `area` | String |
| `bio` | String |

### Service

| Field | Type |
|---|---|
| `_id` | ObjectId |
| `title` | String |
| `category` | String |
| `description` | String |
| `image` | String |
| `basePrice` | Number |
| `estimatedDuration` | String |
| `serviceMode` | String |
| `serviceArea` | String |
| `technicianName` | String |
| `technicianEmail` | String |
| `approvalStatus` | String |
| `isAvailable` | Boolean |

### Booking

| Field | Type |
|---|---|
| `_id` | ObjectId |
| `serviceId` | String |
| `title` | String |
| `price` | Number |
| `imgae` | String |
| `userName` | String |
| `userEmail` | String |
| `technicianEmail` | String |
| `stutus` | String |

**Note:** The current booking field names `imgae` and `stutus` are retained for compatibility with the existing database structure. Consider migrating them to `image` and `status` for consistency.

## 🔌 API Integration

The frontend communicates with the backend through REST API endpoints.

Example API routes:

| Method | Endpoint | Description |
|---|---|---|
| POST | `/users` | Register a user |
| GET | `/users` | Get users |
| GET | `/users/:id` | Get user details |
| GET | `/services` | Get all services |
| GET | `/services/:id` | Get service details |
| POST | `/services` | Create a service |
| PATCH | `/services/:id` | Update a service |
| DELETE | `/services/:id` | Delete a service |
| POST | `/bookings` | Create a booking |
| GET | `/bookings` | Get booking requests |
| PATCH | `/bookings/:id` | Update booking status |

*These are example endpoint conventions. Adjust them to match the implemented backend routes.*

## 💳 Payment Integration

FixMate is designed to support Stripe for secure online payments.

Planned payment workflow:

1. Customer selects a repair service.
2. Customer creates a booking.
3. Backend creates a Stripe Checkout Session.
4. Customer completes payment through Stripe.
5. Backend verifies payment using Stripe's trusted server-side flow or webhook.
6. Booking payment status is updated.

Never trust payment success information sent directly from the frontend.

## 🖼️ Image Upload

FixMate uses ImgBB for image hosting.

Images can be uploaded for:

- User profile pictures
- Technician service images

The frontend or backend uploads images using the ImgBB API and stores the returned image URL in MongoDB.

Keep the ImgBB API key private and configure uploads securely.

## 🚀 Deployment

### Frontend
The Next.js application can be deployed using Vercel.

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Configure the environment variables.
4. Deploy the application.

### Backend
The Node.js and Express API can be deployed using Vercel or another Node.js hosting provider.

Configure MongoDB, JWT, ImgBB, and Stripe credentials in the backend hosting environment.

## 🔒 Security Considerations

- Validate all incoming API requests.
- Protect private routes with JWT authentication.
- Enforce role-based authorization on the backend.
- Never expose secret API keys in frontend code.
- Validate uploaded images and file types.
- Verify Stripe payments on the server.
- Restrict customers to their own bookings.
- Restrict technicians to their assigned booking requests.
- Allow administrators to access all bookings only after authorization.

## 🎯 Future Improvements

- Real-time booking notifications
- Technician ratings and customer reviews
- Advanced booking scheduling
- Booking cancellation and refund management
- Online payment history
- Email notifications
- Admin analytics and reporting
- Technician verification system
- Live chat between customers and technicians

## 👨‍💻 Author

**FixMate — Repair Service Marketplace**

Built to make finding and booking reliable repair services simple and convenient.

---

⭐ If you find this project useful, consider giving it a star on GitHub.