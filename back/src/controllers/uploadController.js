// team-project-PROJET_GL/back/src/controllers/uploadController.js
// This endpoint accepts base64 images and uploads them to Supabase Storage

const { supabase } = require('../config/supabase');

// Handle image upload from base64 (sent from frontend)
exports.uploadProductImages = async (req, res) => {
  try {
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'User not authenticated'
      });
    }

    const { images } = req.body; // Array of base64 image strings

    // Allow empty array (no images to upload)
    if (!images || !Array.isArray(images)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid images format. Expected an array.'
      });
    }

    // If no images, return empty array (allow creating product without images)
    if (images.length === 0) {
      return res.status(200).json({
        success: true,
        message: 'No images to upload',
        data: {
          urls: []
        }
      });
    }

    const uploadedUrls = [];

    // Upload each image to Supabase Storage
    for (let i = 0; i < images.length; i++) {
      try {
        const base64Data = images[i];
        
        // Skip blob URLs (they will be handled by frontend)
        if (base64Data.startsWith('blob:')) {
          continue;
        }

        // Convert base64 to buffer
        let imageBuffer;
        let contentType = 'image/jpeg';
        let fileExt = 'jpg';

        if (base64Data.startsWith('data:image/')) {
          // Extract content type and base64 data
          const matches = base64Data.match(/^data:image\/(\w+);base64,(.+)$/);
          if (matches) {
            contentType = `image/${matches[1]}`;
            fileExt = matches[1];
            const base64String = matches[2];
            imageBuffer = Buffer.from(base64String, 'base64');
          } else {
            console.warn('Invalid base64 format, skipping image');
            continue;
          }
        } else {
          // Assume it's plain base64
          imageBuffer = Buffer.from(base64Data, 'base64');
        }

        // Generate unique filename
        const fileName = `${userId}/${Date.now()}-${i}-${Math.random().toString(36).substring(7)}.${fileExt}`;
        const filePath = `product-images/${fileName}`;

        // Try different bucket names
        let uploadSuccess = false;
        const bucketNames = ['products', 'product-images', 'images'];

        for (const bucketName of bucketNames) {
          try {
            const { data, error } = await supabase.storage
              .from(bucketName)
              .upload(filePath, imageBuffer, {
                contentType: contentType,
                upsert: false
              });

            if (!error) {
              // Get public URL
              const { data: urlData } = supabase.storage
                .from(bucketName)
                .getPublicUrl(filePath);

              uploadedUrls.push(urlData.publicUrl);
              uploadSuccess = true;
              break;
            }
          } catch (bucketError) {
            // Try next bucket
            continue;
          }
        }

        if (!uploadSuccess) {
          console.error('Failed to upload to any bucket');
        }
      } catch (fileError) {
        console.error('Error processing image:', fileError);
        // Continue with other images even if one fails
      }
    }

    if (uploadedUrls.length === 0) {
      return res.status(500).json({
        success: false,
        message: 'Failed to upload any images. Please check your Supabase Storage configuration.'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Images uploaded successfully',
      data: {
        urls: uploadedUrls
      }
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to upload images',
      error: error.message
    });
  }
};

