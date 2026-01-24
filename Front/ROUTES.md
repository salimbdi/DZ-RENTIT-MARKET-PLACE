# DZ-RentIT - Complete Routes Documentation

This document provides a comprehensive list of all available routes in the DZ-RentIT application.

## Public Routes (No Authentication Required)

### Landing & Marketing
- `/` - Landing page with hero, categories, featured items, and platform benefits
- `/signup` - User registration page with social login options
- `/login` - User authentication page with "Remember me" functionality

### Marketplace (Visitor Mode)
- `/marketplace/visitor` - Browse marketplace without authentication (includes sign-up CTAs)

## Authenticated Routes (Login Required)

### Marketplace (Authenticated Users)
- `/marketplace` - Full marketplace with filters, personalized recommendations, and user stats

### User Dashboard
- `/user-dashboard` - Dashboard overview with stats and recent activity
- `/user-dashboard/items` - Manage your listed items
- `/user-dashboard/add-item` - Add new item for rent
- `/user-dashboard/rentals` - View and manage your rentals (items you're borrowing)
- `/user-dashboard/notifications` - View notifications and updates
- `/user-dashboard/settings` - Account settings and preferences

### Profile & Communication
- `/profile` - User profile with ratings, badges, and active listings
- `/chat` - Messaging system for communication between users

### Item & Booking
- `/item/[id]` - Individual item detail page with gallery, reviews, and booking options
- `/book/[id]` - Booking and payment flow for renting an item

## Admin Routes (Admin Access Required)

### Admin Dashboard
- `/admin-dashboard` - Admin overview with platform-wide statistics and pending actions
- `/admin-dashboard/users` - User management (verify, suspend, view activity)
- `/admin-dashboard/items` - Item management (approve/reject listings)
- `/admin-dashboard/rentals` - Monitor all platform rentals
- `/admin-dashboard/disputes` - Handle user disputes and conflicts
- `/admin-dashboard/reports` - Review flagged content and reports
- `/admin-dashboard/analytics` - Platform analytics and performance metrics
- `/admin-dashboard/verifications` - Review user ID and business verifications
- `/admin-dashboard/settings` - Platform configuration and settings

## Features Available Across All Pages

### Global Features
- **Dark Mode Toggle** - Available in all headers and dashboard sidebars
- **Responsive Design** - Mobile-first design with adaptive layouts
- **Language Selector** - GB/EN language option (expandable to other languages)

### Headers
- **Public Header** - Used on landing, signup, login, and visitor marketplace
  - Logo, navigation links, language selector, dark mode toggle, auth buttons
  
- **Authenticated Header** - Used on marketplace, dashboard, profile, chat, etc.
  - Logo, marketplace/rentals/listings links, search, messages, notifications, "Lend Item" button, user menu, dark mode toggle

### Sidebars
- **User Dashboard Sidebar** - Navigation for user dashboard sections
  - Overview, My Items, Add Item, My Rentals, Messages, Notifications, Profile, Settings, theme toggle, logout

- **Admin Sidebar** - Navigation for admin dashboard sections
  - Overview, Users, Items, Rentals, Disputes, Reports, Analytics, Verifications, Settings, theme toggle, logout

### Footer
- Available on landing page and marketplace pages
- Company info, contact details, solution links, platform links, legal links

## Authentication States

### Not Logged In
- Access to: `/`, `/signup`, `/login`, `/marketplace/visitor`
- Redirected from authenticated routes to `/login`

### Logged In (Regular User)
- Access to: All public routes + authenticated routes
- Cannot access: Admin dashboard routes

### Logged In (Admin)
- Access to: All public routes + authenticated routes + admin routes
- Full platform access and management capabilities

## Design System

### Colors
- **Primary**: Purple/Magenta (#8B2D9C) - Used for CTAs, links, active states
- **Secondary**: Orange (#FF8A00) - Used for accents, logo, highlights
- **Success**: Green - Used for "Create account" button, success states
- **Neutral**: Grays, whites, blacks - Used for text, backgrounds, borders

### Typography
- **Font Family**: Inter (primary), Geist Mono (code/mono)
- **Headings**: Bold, clear hierarchy
- **Body**: Readable, consistent line-height

### Components
- Consistent shadcn/ui components across all pages
- Custom DZ-RentIT branded components (Logo, ItemCard, etc.)
- Responsive grid layouts and flexbox
- Smooth transitions and hover states

## Notes for Development

1. **Authentication**: The frontend is built without backend integration. Add your authentication logic manually.
2. **Path Access**: All paths are accessible directly - implement route protection as needed.
3. **Dark Mode**: Fully functional theme system with localStorage persistence.
4. **Responsive**: All pages are mobile-first and fully responsive.
5. **Professional Design**: Consistent purple/orange branding throughout the application.

## Quick Start for Testing

To test different sections of the app:

```
# Public pages
http://localhost:3000/
http://localhost:3000/signup
http://localhost:3000/login
http://localhost:3000/marketplace/visitor

# User pages (assumes logged in)
http://localhost:3000/marketplace
http://localhost:3000/user-dashboard
http://localhost:3000/profile
http://localhost:3000/chat

# Admin pages (assumes admin access)
http://localhost:3000/admin-dashboard
http://localhost:3000/admin-dashboard/users
http://localhost:3000/admin-dashboard/items
http://localhost:3000/admin-dashboard/analytics

# Item pages
http://localhost:3000/item/1
http://localhost:3000/book/1
```

---

**DZ-RentIT** - Smart, secure rentals for owners and renters across Algeria
