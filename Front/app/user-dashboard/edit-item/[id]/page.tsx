"use client"

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2, X, Upload, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { useAuth } from "@/context/AuthContext";
import { itemAPI, categoryAPI, getUploadUrl } from "@/lib/api";
import { toast } from "sonner";
import Link from "next/link";

interface ExistingPhoto {
  id: string;
  url: string;
  isPrimary: boolean;
}

export default function EditItemPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const itemId = params.id as string;

  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    categoryId: '',
    dailyPrice: '',
    depositAmount: '',
    description: '',
    address: '',
    city: '',
    wilaya: '',
    condition: 'Excellent'
  });
  const [existingPhotos, setExistingPhotos] = useState<ExistingPhoto[]>([]);
  const [newPhotos, setNewPhotos] = useState<File[]>([]);
  const [photosToDelete, setPhotosToDelete] = useState<string[]>([]);
  const [isAvailable, setIsAvailable] = useState(true);

  // Fetch item data and categories
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch categories
        const categoriesResponse = await categoryAPI.getCategories();
        if (categoriesResponse.success) {
          setCategories(categoriesResponse.data.categories);
        }

        // Fetch item data
        const itemResponse = await itemAPI.getItemById(itemId);
        const item = itemResponse.data?.item || itemResponse.data;

        if (item) {
          // Check if user owns this item
          if (item.ownerId !== user?.id) {
            toast.error("You don't have permission to edit this item");
            router.push('/user-dashboard/my-items');
            return;
          }

          setFormData({
            title: item.title || '',
            categoryId: item.categoryId || '',
            dailyPrice: item.dailyPrice?.toString() || '',
            depositAmount: item.depositAmount?.toString() || '',
            description: item.description || '',
            address: item.address || '',
            city: item.city || '',
            wilaya: item.wilaya || '',
            condition: item.condition || 'Excellent'
          });
          setIsAvailable(item.isAvailable ?? true);
          setExistingPhotos(item.photos || []);
        }
      } catch (error) {
        console.error('Error fetching item:', error);
        toast.error('Failed to load item data');
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchData();
    }
  }, [itemId, user, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.categoryId || !formData.dailyPrice) {
      toast.error('Please fill in all required fields');
      return;
    }

    setSaving(true);
    try {
      // Create FormData to handle file uploads
      const itemData = new FormData();

      // Add form fields
      Object.entries(formData).forEach(([key, value]) => {
        if (value !== '') {
          itemData.append(key, String(value));
        }
      });

      // Add availability flag
      itemData.append('isAvailable', String(isAvailable));

      // Add new photos
      Array.from(newPhotos).forEach((photo) => {
        itemData.append('photos', photo);
      });

      // Add photos to delete
      if (photosToDelete.length > 0) {
        itemData.append('photosToDelete', JSON.stringify(photosToDelete));
      }

      await itemAPI.updateItem(itemId, itemData);
      toast.success('Item updated successfully!');
      router.push('/user-dashboard/my-items');
    } catch (error: any) {
      console.error('Error updating item:', error);
      toast.error(error.response?.data?.message || 'Failed to update item');
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      const totalPhotos = existingPhotos.length - photosToDelete.length + newPhotos.length + files.length;
      
      if (totalPhotos > 10) {
        toast.error('Maximum 10 photos allowed');
        return;
      }
      setNewPhotos(prev => [...prev, ...files]);
    }
  };

  const removeExistingPhoto = (photoId: string) => {
    setPhotosToDelete(prev => [...prev, photoId]);
  };

  const undoRemovePhoto = (photoId: string) => {
    setPhotosToDelete(prev => prev.filter(id => id !== photoId));
  };

  const removeNewPhoto = (index: number) => {
    setNewPhotos(prev => prev.filter((_, i) => i !== index));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin" />
      </div>
    );
  }

  const activeExistingPhotos = existingPhotos.filter(p => !photosToDelete.includes(p.id));
  const totalPhotos = activeExistingPhotos.length + newPhotos.length;

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/user-dashboard/my-items">
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold">Edit Item</h1>
          <p className="text-muted-foreground">Update your item information</p>
        </div>
      </div>

      <Card>
        <CardContent className="p-6 space-y-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Item Name *</Label>
              <Input
                id="title"
                placeholder="e.g., Professional Camera Sony A7"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="categoryId">Category *</Label>
                <select
                  id="categoryId"
                  className="w-full h-10 rounded-md border border-input bg-background px-3 py-2"
                  value={formData.categoryId}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Category</option>
                  {categories.map(cat => (
                    <optgroup key={cat.id} label={cat.name}>
                      <option value={cat.id}>{cat.name} (General)</option>
                      {cat.children?.map((child: any) => (
                        <option key={child.id} value={child.id}>{child.name}</option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="dailyPrice">Price per Day (DZD) *</Label>
                <Input
                  id="dailyPrice"
                  type="number"
                  placeholder="2500"
                  value={formData.dailyPrice}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  placeholder="e.g. Algiers"
                  value={formData.city}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="condition">Condition</Label>
                <select
                  id="condition"
                  className="w-full h-10 rounded-md border border-input bg-background px-3 py-2"
                  value={formData.condition}
                  onChange={handleChange}
                >
                  <option value="New">New</option>
                  <option value="Excellent">Excellent</option>
                  <option value="Good">Good</option>
                  <option value="Fair">Fair</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="wilaya">Wilaya</Label>
                <Input
                  id="wilaya"
                  placeholder="e.g. Algiers"
                  value={formData.wilaya}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="depositAmount">Deposit Amount (DZD)</Label>
                <Input
                  id="depositAmount"
                  type="number"
                  placeholder="5000"
                  value={formData.depositAmount}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <Input
                id="address"
                placeholder="Full address"
                value={formData.address}
                onChange={handleChange}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                placeholder="Describe your item in detail..."
                rows={5}
                value={formData.description}
                onChange={handleChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label>Photos ({totalPhotos}/10)</Label>
              
              {/* Existing Photos */}
              {existingPhotos.length > 0 && (
                <div className="mb-4">
                  <h4 className="text-sm font-medium mb-2">Current Photos:</h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                    {existingPhotos.map((photo) => {
                      const isDeleted = photosToDelete.includes(photo.id);
                      return (
                        <div key={photo.id} className={`relative group ${isDeleted ? 'opacity-40' : ''}`}>
                          <img
                            src={getUploadUrl(photo.url)}
                            alt="Item photo"
                            className="w-full h-20 object-cover rounded-md"
                          />
                          {isDeleted ? (
                            <button
                              type="button"
                              className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-md"
                              onClick={() => undoRemovePhoto(photo.id)}
                            >
                              <span className="text-white text-xs">Undo</span>
                            </button>
                          ) : (
                            <button
                              type="button"
                              className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                              onClick={() => removeExistingPhoto(photo.id)}
                            >
                              <X className="h-3 w-3" />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Upload New Photos */}
              <div className="border-2 border-dashed border-input rounded-lg p-6 text-center">
                <Upload className="mx-auto h-12 w-12 text-muted-foreground" />
                <p className="mt-2 text-sm text-muted-foreground">Click to upload or drag and drop</p>
                <p className="text-xs text-muted-foreground">PNG, JPG, GIF up to 5MB</p>
                <Input
                  id="photos"
                  type="file"
                  multiple
                  accept="image/*"
                  className="hidden"
                  onChange={handlePhotoChange}
                />
                <Button
                  type="button"
                  variant="outline"
                  className="mt-4"
                  onClick={() => document.getElementById('photos')?.click()}
                  disabled={totalPhotos >= 10}
                >
                  Add More Photos
                </Button>
              </div>

              {/* New Photos Preview */}
              {newPhotos.length > 0 && (
                <div className="mt-4">
                  <h4 className="text-sm font-medium mb-2">New Photos to Upload:</h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                    {newPhotos.map((photo, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={URL.createObjectURL(photo)}
                          alt={`New photo ${index + 1}`}
                          className="w-full h-20 object-cover rounded-md"
                        />
                        <button
                          type="button"
                          className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={() => removeNewPhoto(index)}
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <Label>Availability Status</Label>
              <div className="flex items-center space-x-2">
                <Switch
                  id="is-available"
                  checked={isAvailable}
                  onCheckedChange={setIsAvailable}
                />
                <Label htmlFor="is-available" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  {isAvailable ? 'Available to Rent' : 'Not Available to Rent'}
                </Label>
              </div>
            </div>

            <div className="flex gap-4">
              <Button type="button" variant="outline" className="flex-1" asChild>
                <Link href="/user-dashboard/my-items">Cancel</Link>
              </Button>
              <Button type="submit" className="flex-1" disabled={saving}>
                {saving ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                {saving ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
