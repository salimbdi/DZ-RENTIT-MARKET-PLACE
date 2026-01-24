const cron = require('node-cron');
const reservationController = require('../controllers/reservationController');

let schedulerInitialized = false;

/**
 * Initialize background jobs and schedulers
 */
const initializeSchedulers = () => {
  if (schedulerInitialized) {
    console.log('⚠️ Scheduler already initialized, skipping...');
    return;
  }

  console.log('⏰ Initializing background job schedulers...');

  // Schedule the reservation expiration checker to run every hour
  // This will auto-expire pending reservations that are older than 48 hours
  cron.schedule('0 * * * *', async () => {
    console.log('🔄 Running scheduled reservation expiration check...');
    
    try {
      await reservationController.expirePendingReservations();
      console.log('✅ Reservation expiration check completed');
    } catch (error) {
      console.error('❌ Error during scheduled reservation expiration check:', error);
    }
  }, {
    timezone: "UTC"
  });

  // Optional: Run a more frequent check (every 15 minutes) for demonstration purposes
  // In production, once per hour is sufficient
  // cron.schedule('*/15 * * * *', async () => {
  //   console.log('🔄 Running frequent reservation expiration check...');
  //
  //   try {
  //     await reservationController.expirePendingReservations();
  //     console.log('✅ Frequent reservation expiration check completed');
  //   } catch (error) {
  //     console.error('❌ Error during frequent reservation expiration check:', error);
  //   }
  // });

  console.log('✅ All background schedulers initialized successfully');
  schedulerInitialized = true;
};

module.exports = {
  initializeSchedulers
};