-- PostgreSQL initialization script for DZ-RentIt application
-- This script runs once during container initialization

-- Note: When running as init script in Docker, we're already connected to dzrentit_db
-- The \c command is commented out to avoid issues in Docker initialization
-- \c dzrentit_db;

-- Create extensions if they don't exist
CREATE EXTENSION IF NOT EXISTS "uuid-ossp" WITH SCHEMA public;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  firstName VARCHAR(255) NOT NULL,
  lastName VARCHAR(255) NOT NULL,
  phoneNumber VARCHAR(50),
  isEmailVerified BOOLEAN DEFAULT FALSE,
  profilePicture VARCHAR(500),
  averageRating DECIMAL(3,2) DEFAULT 0.00,
  totalRatings INTEGER DEFAULT 0,
  createdAt TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updatedAt TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  role VARCHAR(50) DEFAULT 'user'
);

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  description TEXT,
  parentId UUID REFERENCES categories(id),
  icon VARCHAR(255),
  orderIndex INTEGER DEFAULT 0,
  createdAt TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create items table
CREATE TABLE IF NOT EXISTS items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ownerId UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  categoryId UUID NOT NULL REFERENCES categories(id),
  title VARCHAR(500) NOT NULL,
  description TEXT NOT NULL,
  dailyPrice DECIMAL(10,2) NOT NULL,
  depositAmount DECIMAL(10,2) DEFAULT 0.00,
  address VARCHAR(500),
  city VARCHAR(100),
  wilaya VARCHAR(100),
  latitude DECIMAL(10,8),
  longitude DECIMAL(11,8),
  condition VARCHAR(100),
  isAvailable BOOLEAN DEFAULT TRUE,
  totalRentals INTEGER DEFAULT 0,
  ratingAverage DECIMAL(3,2) DEFAULT 0.00,
  totalReviews INTEGER DEFAULT 0,
  createdAt TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updatedAt TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create item_photos table
CREATE TABLE IF NOT EXISTS item_photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  itemId UUID NOT NULL REFERENCES items(id) ON DELETE CASCADE,
  url VARCHAR(1000) NOT NULL,
  isPrimary BOOLEAN DEFAULT FALSE,
  orderIndex INTEGER DEFAULT 0,
  createdAt TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create reservations table
CREATE TABLE IF NOT EXISTS reservations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  itemId UUID NOT NULL REFERENCES items(id) ON DELETE CASCADE,
  renterId UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  ownerId UUID NOT NULL, -- Not a foreign key to avoid circular dependency
  startDate TIMESTAMP WITH TIME ZONE NOT NULL,
  endDate TIMESTAMP WITH TIME ZONE NOT NULL,
  status VARCHAR(50) DEFAULT 'pending', -- pending, approved, rejected, active, completed, cancelled
  totalPrice DECIMAL(10,2) NOT NULL,
  discountApplied DECIMAL(10,2) DEFAULT 0.00,
  depositAmount DECIMAL(10,2) NOT NULL,
  notes TEXT,
  cancellationReason TEXT,
  approvedAt TIMESTAMP WITH TIME ZONE,
  completedAt TIMESTAMP WITH TIME ZONE,
  cancelledAt TIMESTAMP WITH TIME ZONE,
  createdAt TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updatedAt TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create availability_calendar table
CREATE TABLE IF NOT EXISTS availability_calendar (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  itemId UUID NOT NULL REFERENCES items(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  status VARCHAR(50) DEFAULT 'available', -- available, pending_approval, reserved, blocked
  reservationId UUID REFERENCES reservations(id) ON DELETE SET NULL,
  createdAt TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create verification_codes table
CREATE TABLE IF NOT EXISTS verification_codes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  userId UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  code VARCHAR(6) NOT NULL,
  expiresAt TIMESTAMP WITH TIME ZONE NOT NULL,
  isUsed BOOLEAN DEFAULT FALSE,
  createdAt TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updatedAt TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create notifications table
CREATE TABLE IF NOT EXISTS notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  userId UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type VARCHAR(100) NOT NULL,
  title VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  relatedEntityType VARCHAR(100),
  relatedEntityId UUID,
  isRead BOOLEAN DEFAULT FALSE,
  createdAt TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create reviews table
CREATE TABLE IF NOT EXISTS reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reservationId UUID NOT NULL REFERENCES reservations(id) ON DELETE CASCADE,
  reviewerId UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  revieweeId UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  itemId UUID NOT NULL REFERENCES items(id) ON DELETE CASCADE,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  reviewType VARCHAR(50) NOT NULL, -- 'item' or 'user'
  createdAt TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create messages table
CREATE TABLE IF NOT EXISTS messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reservationId UUID NOT NULL REFERENCES reservations(id) ON DELETE CASCADE,
  senderId UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  receiverId UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  isRead BOOLEAN DEFAULT FALSE,
  createdAt TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create reports table
CREATE TABLE IF NOT EXISTS reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reporterId UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  reportedUserId UUID REFERENCES users(id) ON DELETE CASCADE,
  reportedItemId UUID REFERENCES items(id) ON DELETE CASCADE,
  reportType VARCHAR(100) NOT NULL,
  reason VARCHAR(255) NOT NULL,
  description TEXT,
  status VARCHAR(50) DEFAULT 'pending', -- pending, resolved, rejected
  adminNotes TEXT,
  resolvedBy UUID REFERENCES users(id) ON DELETE SET NULL,
  resolvedAt TIMESTAMP WITH TIME ZONE,
  createdAt TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create platform_stats table
CREATE TABLE IF NOT EXISTS platform_stats (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  statDate DATE NOT NULL,
  totalUsers INTEGER DEFAULT 0,
  newUsersToday INTEGER DEFAULT 0,
  totalItems INTEGER DEFAULT 0,
  newItemsToday INTEGER DEFAULT 0,
  totalReservations INTEGER DEFAULT 0,
  newReservationsToday INTEGER DEFAULT 0,
  completedReservations INTEGER DEFAULT 0,
  revenueToday DECIMAL(12,2) DEFAULT 0.00,
  activeRentals INTEGER DEFAULT 0,
  createdAt TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_items_owner_id ON items(ownerId);
CREATE INDEX IF NOT EXISTS idx_items_category_id ON items(categoryId);
CREATE INDEX IF NOT EXISTS idx_items_available ON items(isAvailable);
CREATE INDEX IF NOT EXISTS idx_items_created_at ON items(createdAt DESC);
CREATE INDEX IF NOT EXISTS idx_reservations_renter_id ON reservations(renterId);
CREATE INDEX IF NOT EXISTS idx_reservations_owner_id ON reservations(ownerId);
CREATE INDEX IF NOT EXISTS idx_reservations_status ON reservations(status);
CREATE INDEX IF NOT EXISTS idx_reservations_dates ON reservations(startDate, endDate);
CREATE INDEX IF NOT EXISTS idx_reservations_item_id ON reservations(itemId);
CREATE INDEX IF NOT EXISTS idx_verification_codes_user_id ON verification_codes(userId);
CREATE INDEX IF NOT EXISTS idx_verification_codes_code ON verification_codes(code);
CREATE INDEX IF NOT EXISTS idx_verification_codes_expires_at ON verification_codes(expiresAt) WHERE isUsed = false;
CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON notifications(userId);
CREATE INDEX IF NOT EXISTS idx_availability_calendar_item_date ON availability_calendar(itemId, date);
CREATE INDEX IF NOT EXISTS idx_availability_calendar_reservation_id ON availability_calendar(reservationId);

-- Insert default categories
INSERT INTO categories (name, slug, description) VALUES
  ('Électroménager', 'electromenager', 'Appareils électroménagers pour la maison') ON CONFLICT (slug) DO NOTHING,
  ('Outils', 'outils', 'Outils de bricolage et professionnels') ON CONFLICT (slug) DO NOTHING,
  ('Électronique', 'electronique', 'Équipements électroniques') ON CONFLICT (slug) DO NOTHING,
  ('Voiture', 'voiture', 'Véhicules et accessoires automobiles') ON CONFLICT (slug) DO NOTHING,
  ('Maison', 'maison', 'Meubles et accessoires de maison') ON CONFLICT (slug) DO NOTHING,
  ('Sport', 'sport', 'Équipements sportifs') ON CONFLICT (slug) DO NOTHING,
  ('Jardinage', 'jardinage', 'Outils et équipements de jardinage') ON CONFLICT (slug) DO NOTHING,
  ('Événements', 'evenements', 'Matériel pour événements et fêtes') ON CONFLICT (slug) DO NOTHING;

-- Insert an admin user for testing (optional)
-- INSERT INTO users (email, password, firstName, lastName, isEmailVerified) VALUES 
--   ('admin@dzrentit.dz', '$2b$10$00000000000000000000000000000000000000000000000000000', 'Admin', 'DZ-RentIt', true) 
--   ON CONFLICT (email) DO NOTHING;

-- Grant necessary permissions
GRANT ALL PRIVILEGES ON TABLE users TO dzrentit_user;
GRANT ALL PRIVILEGES ON TABLE categories TO dzrentit_user;
GRANT ALL PRIVILEGES ON TABLE items TO dzrentit_user;
GRANT ALL PRIVILEGES ON TABLE item_photos TO dzrentit_user;
GRANT ALL PRIVILEGES ON TABLE reservations TO dzrentit_user;
GRANT ALL PRIVILEGES ON TABLE availability_calendar TO dzrentit_user;
GRANT ALL PRIVILEGES ON TABLE verification_codes TO dzrentit_user;
GRANT ALL PRIVILEGES ON TABLE notifications TO dzrentit_user;
GRANT ALL PRIVILEGES ON TABLE reviews TO dzrentit_user;
GRANT ALL PRIVILEGES ON TABLE messages TO dzrentit_user;
GRANT ALL PRIVILEGES ON TABLE reports TO dzrentit_user;
GRANT ALL PRIVILEGES ON TABLE platform_stats TO dzrentit_user;

-- Grant USAGE and SELECT on all sequences to dzrentit_user (for uuid generation)
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO dzrentit_user;

-- Enable Row Level Security (optional - uncomment if needed)
-- ALTER TABLE users ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE items ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;