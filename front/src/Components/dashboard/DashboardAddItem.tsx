"use client"

import React, { useState, useEffect } from "react"
import { Upload, X } from "lucide-react"
import api from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';
interface DashboardAddItemProps {
  onSuccess: () => void
}

interface Category {
  id: string; // Primary key from categories table
  category_id?: string; // Optional alias for compatibility
  name: string;
  [key: string]: any;
}

export default function DashboardAddItem({ onSuccess }: DashboardAddItemProps) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    availability: "available",
  })
  const [images, setImages] = useState<string[]>([])
  const [imageFiles, setImageFiles] = useState<File[]>([])

  // جلب الفئات من API
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setCategoriesLoading(true);
        const response = await api.getCategories();
        if (response.success && response.data?.categories) {
          setCategories(response.data.categories);
        }
      } catch (error) {
        console.error('Error fetching categories:', error);
        // في حالة الخطأ، يمكنك استخدام قائمة احتياطية أو عرض رسالة
      } finally {
        setCategoriesLoading(false);
      }
    };

    fetchCategories();
  }, []);

  // Compress and convert File to base64
  const compressImage = (file: File, maxWidth: number = 1920, quality: number = 0.8): Promise<File> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;

          // Calculate new dimensions
          if (width > maxWidth) {
            height = (height * maxWidth) / width;
            width = maxWidth;
          }

          canvas.width = width;
          canvas.height = height;

          const ctx = canvas.getContext('2d');
          if (!ctx) {
            reject(new Error('Failed to get canvas context'));
            return;
          }

          ctx.drawImage(img, 0, 0, width, height);

          canvas.toBlob(
            (blob) => {
              if (blob) {
                const compressedFile = new File([blob], file.name, {
                  type: file.type,
                  lastModified: Date.now(),
                });
                resolve(compressedFile);
              } else {
                reject(new Error('Failed to compress image'));
              }
            },
            file.type,
            quality
          );
        };
        img.onerror = () => reject(new Error('Failed to load image'));
        img.src = e.target?.result as string;
      };
      reader.onerror = () => reject(new Error('Failed to read file'));
    });
  };

  // Convert File to base64
  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Validate category_id is a UUID before proceeding
      if (formData.category) {
        const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
        if (!uuidRegex.test(formData.category)) {
          alert('Please select a valid category');
          setLoading(false);
          return;
        }
      }

      let imageUrls: string[] = [];

      // رفع الصور إذا كانت هناك ملفات فعلية (ليست blob URLs فقط)
      if (imageFiles.length > 0 && imageFiles.every(file => file instanceof File)) {
        try {
          // Compress images first to reduce size
          const compressedFiles = await Promise.all(
            imageFiles.map(file => compressImage(file).catch(() => file)) // Fallback to original if compression fails
          );

          // Convert compressed files to base64
          const base64Images = await Promise.all(
            compressedFiles.map(file => fileToBase64(file))
          );

          // Filter out empty or invalid base64 strings
          const validBase64Images = base64Images.filter(img => img && typeof img === 'string' && img.length > 0);

          if (validBase64Images.length > 0) {
            // Upload images to server
            try {
              const uploadResponse = await api.uploadImages(validBase64Images);
              if (uploadResponse.success && uploadResponse.data?.urls) {
                imageUrls = uploadResponse.data.urls;
              } else {
                console.error('Failed to upload images:', uploadResponse);
                alert('فشل في رفع الصور. سيتم إنشاء المنتج بدون صور.');
                imageUrls = []; // Set to empty array to continue
              }
            } catch (uploadError: any) {
              console.error('Error uploading images:', uploadError);
              // Only show alert if it's not a "payload too large" error (which is expected sometimes)
              if (uploadError.message && !uploadError.message.includes('entity too large')) {
                alert('خطأ في رفع الصور: ' + (uploadError.message || 'خطأ غير معروف') + '. سيتم إنشاء المنتج بدون صور.');
              }
              imageUrls = []; // Set to empty array to continue
            }
          }
        } catch (uploadError: any) {
          console.error('Error uploading images:', uploadError);
          // Only show alert if it's not a "payload too large" error (which is expected sometimes)
          if (uploadError.message && !uploadError.message.includes('entity too large')) {
            alert('خطأ في رفع الصور: ' + (uploadError.message || 'خطأ غير معروف') + '. سيتم إنشاء المنتج بدون صور.');
          }
          imageUrls = []; // Set to empty array to continue
        }
      }

      // إنشاء المنتج
      const response = await api.createProduct({
        title: formData.name,
        description: formData.description,
        price: parseFloat(formData.price),
        price_unit: 'per day',
        category_id: formData.category,
        location: '',
        images: imageUrls
      });

      if (response.success) {
        alert('تم إضافة المنتج بنجاح!');
        // Reset form
        setFormData({
          name: "",
          description: "",
          price: "",
          category: "",
          availability: "available",
        });
        setImages([]);
        setImageFiles([]);
        onSuccess();
      } else {
        alert(response.message || 'فشل في إضافة المنتج');
      }
    } catch (error: any) {
      alert(error.message || 'حدث خطأ');
    } finally {
      setLoading(false);
    }
  };


  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files) {
      const fileArray = Array.from(files);
      const newImageFiles = [...imageFiles, ...fileArray];
      setImageFiles(newImageFiles);
      
      // Create preview URLs for display
      const newImages = fileArray.map((file) => URL.createObjectURL(file));
      setImages([...images, ...newImages]);
    }
  }

  const removeImage = (index: number) => {
    // Revoke the blob URL to free memory
    URL.revokeObjectURL(images[index]);
    
    // Remove from both arrays
    setImages(images.filter((_, i) => i !== index));
    setImageFiles(imageFiles.filter((_, i) => i !== index));
  }



  return (
    <div className="max-w-[900px] mx-auto px-4">
      {/* Header */}
      <div className="mb-8 md:mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Add New Item</h1>
        <p className="text-base text-gray-500">Fill in the details to list your item for rent</p>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl p-8 border border-gray-300"
      >
        {/* Grid for inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-6 mb-6">
          {/* Item Name */}
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="text-sm font-semibold text-gray-900">
              Item Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g., Canon EOS R5 Camera"
              className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm text-gray-900 bg-white transition focus:outline-none focus:ring-2 focus:ring-purple-700 focus:border-purple-700"
              required
            />
          </div>

          {/* Category */}
          <div className="flex flex-col gap-2">
            <label htmlFor="category" className="text-sm font-semibold text-gray-900">
              Category *
            </label>
            <select
  id="category"
  name="category"
  value={formData.category}
  onChange={handleChange}
  className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm text-gray-900 bg-white transition focus:outline-none focus:ring-2 focus:ring-purple-700 focus:border-purple-700"
  required
  disabled={categoriesLoading}
>
  <option value="">
    {categoriesLoading ? "جاري تحميل الفئات..." : "Select a category"}
  </option>
  {categories.map((cat) => {
    // Use id from database (categories table has 'id' column)
    const categoryId = cat.id || cat.category_id;
    const categoryName = cat.name || cat.label || 'Unnamed Category';
    
    // Validate that categoryId is a valid UUID format
    if (!categoryId) {
      console.warn('Category missing ID:', cat);
      return null;
    }
    
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(categoryId)) {
      console.warn('Invalid category ID format:', categoryId, cat);
      return null;
    }
    
    return (
      <option key={`category-${categoryId}`} value={categoryId}>
        {categoryName}
      </option>
    );
  })}
</select>

          </div>

          {/* Price */}
          <div className="flex flex-col gap-2">
            <label htmlFor="price" className="text-sm font-semibold text-gray-900">
              Daily Price (DZ) *
            </label>
            <input
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="0.00"
              min="0"
              step="0.01"
              className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm text-gray-900 bg-white transition focus:outline-none focus:ring-2 focus:ring-purple-700 focus:border-purple-700"
              required
            />
          </div>

          {/* Availability */}
          <div className="flex flex-col gap-2">
            <label htmlFor="availability" className="text-sm font-semibold text-gray-900">
              Availability *
            </label>
            <select
              id="availability"
              name="availability"
              value={formData.availability}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm text-gray-900 bg-white transition focus:outline-none focus:ring-2 focus:ring-purple-700 focus:border-purple-700"
              required
            >
              <option value="available">Available</option>
              <option value="unavailable">Unavailable</option>
            </select>
          </div>
        </div>

        {/* Description */}
        <div className="flex flex-col gap-2 mb-6">
          <label htmlFor="description" className="text-sm font-semibold text-gray-900">
            Description *
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Provide a detailed description of your item..."
            rows={5}
            className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm text-gray-900 bg-white transition resize-y focus:outline-none focus:ring-2 focus:ring-purple-700 focus:border-purple-700 font-sans"
            required
          />
        </div>

        {/* Image Upload */}
        <div className="flex flex-col gap-3 mb-6">
          <label className="text-sm font-semibold text-gray-900">Images *</label>

          <div className="relative">
            <input
              type="file"
              id="images"
              accept="image/*"
              multiple
              onChange={handleImageUpload}
              className="hidden"
            />
            <label
              htmlFor="images"
              className="flex flex-col items-center justify-center gap-3 p-12 border-2 border-dashed border-gray-300 rounded-lg bg-gray-50 text-gray-500 cursor-pointer transition hover:border-purple-700 hover:bg-purple-50"
            >
              <Upload size={32} />
              <span>Click to upload images</span>
              <span className="text-xs text-gray-400">PNG, JPG up to 10MB</span>
            </label>
          </div>

          {images.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
              {images.map((image, index) => (
                <div key={`image-${index}-${image.substring(0, 20)}`} className="relative aspect-square rounded-md overflow-hidden border border-gray-300">
                  <img
                    src={image || "/placeholder.svg"}
                    alt={`Preview ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute top-2 right-2 bg-black bg-opacity-60 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-700 transition"
                    aria-label={`Remove image ${index + 1}`}
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Form Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-end border-t border-gray-300 pt-6">
          <button
            type="button"
            className="px-6 py-3 border border-gray-300 rounded-md text-sm font-semibold text-gray-500 hover:bg-gray-100 transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-8 py-3 bg-gradient-to-tr from-yellow-400 to-yellow-600 text-white rounded-md text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-transform"
          >
            Publish Item
          </button>
        </div>
      </form>
    </div>
  )
}
