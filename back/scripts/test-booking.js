
const { sequelize, Item, Reservation, AvailabilityCalendar, User, Notification } = require('../src/models');
const { Op, Sequelize } = require('sequelize');

async function testBooking() {
    let transaction;
    try {
        console.log('Connecting to DB...');
        await sequelize.authenticate();
        console.log('Connected.');

        // Mock data
        const item = await Item.findOne();
        if (!item) {
            console.log('No item found to test with.');
            return;
        }
        console.log('Found item:', item.id);

        const user = await User.findOne({ where: { id: { [Op.ne]: item.ownerId } } });
        if (!user) {
            console.log('No renter user found.');
            return;
        }
        console.log('Found renter:', user.id);

        const startDate = new Date();
        startDate.setDate(startDate.getDate() + 1); // Tomorrow
        const endDate = new Date(startDate);
        endDate.setDate(endDate.getDate() + 2); // 2 days later

        console.log('Testing reservation for:', startDate, 'to', endDate);

        transaction = await sequelize.transaction();
        console.log('Transaction started.');

        // Check availability
        const unavailableDates = await AvailabilityCalendar.findAll({
            where: {
                itemId: item.id,
                date: {
                    [Op.between]: [startDate, endDate]
                },
                status: {
                    [Op.in]: ['reserved', 'blocked_by_owner']
                }
            },
            transaction,
            lock: Sequelize.Transaction.LOCK.UPDATE
        });

        console.log('Availability check result:', unavailableDates.length);

        if (unavailableDates.length > 0) {
            console.log('Dates unavailable.');
            await transaction.rollback();
            return;
        }

        // Create reservation
        const reservation = await Reservation.create({
            itemId: item.id,
            renterId: user.id,
            ownerId: item.ownerId,
            startDate: startDate,
            endDate: endDate,
            status: 'pending',
            basePrice: 100,
            totalPrice: 100,
            depositAmount: 0,
        }, { transaction });

        console.log('Reservation created:', reservation.id);

        // Create calendar entries
        const calendarPromises = [];
        const currentDate = new Date(startDate);
        while (currentDate <= endDate) {
            calendarPromises.push(
                AvailabilityCalendar.create({
                    itemId: item.id,
                    date: new Date(currentDate),
                    status: 'pending_approval',
                    reservationId: reservation.id
                }, { transaction })
            );
            currentDate.setDate(currentDate.getDate() + 1);
        }
        await Promise.all(calendarPromises);
        console.log('Calendar entries created.');

        await transaction.commit();
        console.log('Transaction committed successfully.');

        // Test data retrieval with associations
        console.log('Fetching reservation details...');
        const reservationWithDetails = await Reservation.findByPk(reservation.id, {
            include: [
                {
                    model: Item,
                    as: 'item',
                    include: [{
                        model: User,
                        as: 'owner',
                        attributes: ['id', 'firstName', 'lastName', 'email']
                    }]
                },
                {
                    model: User,
                    as: 'renter',
                    attributes: ['id', 'firstName', 'lastName', 'email']
                }
            ]
        });

        if (!reservationWithDetails) {
            console.error('Failed to fetch reservation with details');
            return;
        }
        console.log('Fetched reservation details for renter:', reservationWithDetails.renter.firstName);

        // Test notification creation
        console.log('Creating notification...');
        await Notification.create({
            userId: item.ownerId,
            type: 'reservation_request',
            title: 'New Reservation Request',
            message: `${reservationWithDetails.renter.firstName} ${reservationWithDetails.renter.lastName} has requested to rent your item "${item.title}"`,
            relatedEntityType: 'reservation',
            relatedEntityId: reservation.id
        });
        console.log('Notification created.');

    } catch (error) {
        console.error('Error during test:', error);
        if (transaction) {
            try {
                await transaction.rollback();
                console.log('Transaction rolled back.');
            } catch (e) {
                console.log('Rollback failed:', e.message);
            }
        }
    } finally {
        await sequelize.close();
    }
}

testBooking();
