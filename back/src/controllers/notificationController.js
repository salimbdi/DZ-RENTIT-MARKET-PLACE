const {
  Notification,
  Rental,
  Product,
  User,
  Conversation,
} = require("../models");
const { Op } = require("sequelize");
const { supabase } = require("../config/supabase");
/**
 * Get all notifications for current user
 */
exports.getNotifications = async (req, res) => {
  try {
    const userId = req.userId;
    const { isRead, type } = req.query;

    // Build Supabase query
    let query = supabase
      .from('notifications')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(100);

    if (isRead !== undefined) {
      query = query.eq('is_read', isRead === 'true');
    }

    if (type) {
      query = query.eq('type', type);
    }

    const { data: notifications, error } = await query;

    if (error) {
      console.error('❌ Supabase query error:', error);
      throw error;
    }

    // Enrich notifications with related data
    const enrichedNotifications = await Promise.all(
      (notifications || []).map(async (notif) => {
        const notifData = { ...notif };

        // Normalize date field names
        notifData.createdAt = notifData.created_at;
        notifData.updatedAt = notifData.updated_at;
        notifData.userId = notifData.user_id;
        notifData.rentalId = notifData.rental_id;
        notifData.productId = notifData.product_id;
        notifData.conversationId = notifData.conversation_id;
        notifData.isRead = notifData.is_read;

        // Fetch rental data if exists
        if (notifData.rental_id) {
          try {
            const { data: rental } = await supabase
              .from("rentals")
              .select(
                `
                *,
                product:products!rentals_product_id_fkey (
                  product_id,
                  title,
                  images
                ),
                renter:users!rentals_renter_id_fkey (
                  id,
                  first_name,
                  last_name,
                  email,
                  profile_picture
                ),
                owner:users!rentals_owner_id_fkey (
                  id,
                  first_name,
                  last_name,
                  email,
                  profile_picture
                )
              `
              )
              .eq("id", notifData.rental_id)
              .single();

            if (rental) {
              notifData.rental = rental;
            }
          } catch (err) {
            console.error("Error fetching rental:", err);
          }
        }

        // Fetch product data if exists and rental not already fetched
        if (notifData.product_id && !notifData.rental) {
          try {
            const { data: product } = await supabase
              .from("products")
              .select("product_id, title, images")
              .eq("product_id", notifData.product_id)
              .single();

            if (product) {
              notifData.product = product;
            }
          } catch (err) {
            console.error("Error fetching product:", err);
          }
        }

        return notifData;
      })
    );

    res.status(200).json({
      success: true,
      data: { notifications: enrichedNotifications },
    });
  } catch (error) {
    console.error("❌ Get notifications error:", error);
    console.error("Error details:", {
      message: error.message,
      stack: error.stack,
      name: error.name,
    });

    res.status(500).json({
      success: false,
      message: "Failed to get notifications",
      error: error.message,
    });
  }
};

/**
 * Get unread notifications count
 */
exports.getUnreadCount = async (req, res) => {
  try {
    const userId = req.userId;

    const { count, error } = await supabase
      .from('notifications')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId)
      .eq('is_read', false);

    if (error) {
      console.error('❌ Supabase count error:', error);
      throw error;
    }

    res.status(200).json({
      success: true,
      data: { count: count || 0 },
    });
  } catch (error) {
    console.error("Get unread count error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to get unread count",
      error: error.message,
    });
  }
};

/**
 * Mark notification as read
 */
exports.markAsRead = async (req, res) => {
  try {
    const userId = req.userId;
    const { notificationId } = req.params;

    // First check if notification exists and belongs to user
    const { data: notification, error: fetchError } = await supabase
      .from('notifications')
      .select('*')
      .eq('id', notificationId)
      .eq('user_id', userId)
      .single();

    if (fetchError || !notification) {
      return res.status(404).json({
        success: false,
        message: "Notification not found",
      });
    }

    // Update notification
    const { data: updatedNotification, error: updateError } = await supabase
      .from('notifications')
      .update({ is_read: true, updated_at: new Date().toISOString() })
      .eq('id', notificationId)
      .eq('user_id', userId)
      .select()
      .single();

    if (updateError) {
      console.error('❌ Supabase update error:', updateError);
      throw updateError;
    }

    res.status(200).json({
      success: true,
      message: "Notification marked as read",
      data: { notification: updatedNotification },
    });
  } catch (error) {
    console.error("Mark as read error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to mark notification as read",
      error: error.message,
    });
  }
};

/**
 * Mark all notifications as read
 */
exports.markAllAsRead = async (req, res) => {
  try {
    const userId = req.userId;

    const { error } = await supabase
      .from('notifications')
      .update({ 
        is_read: true, 
        updated_at: new Date().toISOString() 
      })
      .eq('user_id', userId)
      .eq('is_read', false);

    if (error) {
      console.error('❌ Supabase update error:', error);
      throw error;
    }

    res.status(200).json({
      success: true,
      message: "All notifications marked as read",
    });
  } catch (error) {
    console.error("Mark all as read error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to mark all notifications as read",
      error: error.message,
    });
  }
};

/**
 * Delete notification
 */
exports.deleteNotification = async (req, res) => {
  try {
    const userId = req.userId;
    const { notificationId } = req.params;

    // First check if notification exists and belongs to user
    const { data: notification, error: fetchError } = await supabase
      .from('notifications')
      .select('*')
      .eq('id', notificationId)
      .eq('user_id', userId)
      .single();

    if (fetchError || !notification) {
      return res.status(404).json({
        success: false,
        message: "Notification not found",
      });
    }

    // Delete notification
    const { error: deleteError } = await supabase
      .from('notifications')
      .delete()
      .eq('id', notificationId)
      .eq('user_id', userId);

    if (deleteError) {
      console.error('❌ Supabase delete error:', deleteError);
      throw deleteError;
    }

    res.status(200).json({
      success: true,
      message: "Notification deleted",
    });
  } catch (error) {
    console.error("Delete notification error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete notification",
      error: error.message,
    });
  }
};

/**
 * Helper function to create notification (used by other controllers)
 * Maps notification types to match Supabase CHECK constraint:
 * 'reservation', 'message', 'review', 'system', 'admin'
 */
exports.createNotification = async (data) => {
  try {
    console.log('Creating notification with data:', data);
    
    // Map notification types to match Supabase CHECK constraint
    const typeMapping = {
      'rental_request': 'reservation',
      'rental_accepted': 'reservation',
      'rental_rejected': 'reservation',
      'rental': 'reservation',
      'message': 'message',
      'review': 'review',
      'system': 'system',
      'admin': 'admin'
    };
    
    const mappedType = typeMapping[data.type] || 'system';
    
    // Generate UUID for notification id
    const crypto = require('crypto');
    const notificationId = crypto.randomUUID();
    
    const notificationData = {
      id: notificationId,
      user_id: data.userId,
      type: mappedType,
      title: data.title,
      message: data.message,
      rental_id: data.rentalId || null,
      product_id: data.productId || null,
      conversation_id: data.conversationId || null,
      related_entity_type: data.relatedEntityType || null,
      related_entity_id: data.relatedEntityId || null,
      metadata: data.metadata || {},
      is_read: false,
    };
    
    console.log('Inserting notification into Supabase:', notificationData);
    
    const { data: notification, error } = await supabase
      .from('notifications')
      .insert(notificationData)
      .select()
      .single();
    
    if (error) {
      console.error('❌ Supabase insert error:', error);
      throw error;
    }
    
    console.log('✅ Notification created successfully in Supabase:', notification.id);
    return notification;
  } catch (error) {
    console.error("❌ Create notification error:", error);
    console.error("Error details:", {
      message: error.message,
      stack: error.stack,
      name: error.name,
      code: error.code,
      details: error.details,
      hint: error.hint,
    });
    throw error;
  }
};
