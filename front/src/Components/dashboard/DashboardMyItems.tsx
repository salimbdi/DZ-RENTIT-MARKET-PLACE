"use client"

import { useState, useEffect } from "react"
import { Package, Edit, Trash2, Eye, Loader2 } from "lucide-react"
import { useNavigate } from "react-router-dom"
import api from "../../services/api"

interface DashboardMyItemsProps {
  onAddItem: () => void
  onEditItem: (itemId: number) => void
}

interface Product {
  product_id: string
  title: string
  description: string
  price: number
  category_id: string
  rental_status: string
  created_at: string
  product_photos?: Array<{ url: string; ordering: number }>
  owner?: {
    id: string
    first_name: string
    last_name: string
    email: string
    profile_picture?: string
  }
  category?: {
    name: string
  }
}

export default function DashboardMyItems({ onAddItem, onEditItem }: DashboardMyItemsProps) {
  const [items, setItems] = useState<Product[]>([])
  const [selectedItem, setSelectedItem] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()

  useEffect(() => {
    fetchMyItems()
  }, [])

  const fetchMyItems = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await api.getMyProducts()
      if (response.success && response.data.products) {
        setItems(response.data.products)
      }
    } catch (err: any) {
      console.error('Error fetching my items:', err)
      setError(err.message || 'Failed to load items')
    } finally {
      setLoading(false)
    }
  }

  const handleView = (item: Product) => {
    navigate(`/item/${item.product_id}`)
  }

  const handleEdit = (itemId: string) => {
    onEditItem(parseInt(itemId))
    // You can also navigate to edit page if you have one
  }

  const handleDelete = async (itemId: string) => {
    if (confirm("Are you sure you want to delete this item?")) {
      try {
        await api.deleteProduct(itemId)
        setItems(items.filter((item) => item.product_id !== itemId))
      } catch (err: any) {
        alert(err.message || 'Failed to delete item')
      }
    }
  }

  const getImageUrl = (product: Product) => {
    if (product.product_photos && product.product_photos.length > 0) {
      const photoUrl = product.product_photos[0].url;
      // Sort by ordering if available
      const sortedPhotos = [...product.product_photos].sort((a, b) => (a.ordering || 0) - (b.ordering || 0));
      const firstPhoto = sortedPhotos[0];
      return firstPhoto.url || photoUrl;
    }
    return "/placeholder.svg"
  }

  // Handle image load error
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.target as HTMLImageElement;
    target.src = "/placeholder.svg";
  }

  const getStatusColor = (status: string) => {
    switch (status?.toUpperCase()) {
      case 'ACTIVE':
        return "bg-green-100 text-green-600"
      case 'RENTED':
        return "bg-blue-100 text-blue-600"
      case 'INACTIVE':
      case 'UNAVAILABLE':
        return "bg-gray-100 text-gray-500"
      default:
        return "bg-gray-100 text-gray-500"
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-yellow-500" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-500 mb-4">{error}</p>
        <button
          onClick={fetchMyItems}
          className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600"
        >
          Retry
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Items</h1>
          <p className="text-gray-500 text-base">Manage your rental listings</p>
        </div>
        <button
          onClick={onAddItem}
          className="flex items-center gap-2 bg-gradient-to-br from-yellow-400 to-yellow-600 text-white px-6 py-3 rounded-lg text-sm font-semibold shadow-lg
                     hover:shadow-xl hover:-translate-y-0.5 transition-transform duration-200"
        >
          <Package size={20} />
          Add New Item
        </button>
      </div>

      {items.length === 0 ? (
  <div className="text-center py-12">
    <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
    <p className="text-gray-500 mb-4">You haven't added any items yet</p>
    <button
      onClick={onAddItem}
      className="px-6 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600"
    >
      Add Your First Item
    </button>
  </div>
) : (
  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
    {items.map((item) => (
      <div
        key={item.product_id}
        className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-transform duration-200"
      >
              <div className="relative h-48 overflow-hidden bg-gray-100">
                <img
                  src={getImageUrl(item)}
                  alt={item.title}
                  className="w-full h-full object-cover"
                  onError={handleImageError}
                  loading="lazy"
                />
                <div
                  className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold capitalize ${getStatusColor(item.rental_status)}`}
                >
                  {item.rental_status || 'ACTIVE'}
                </div>
              </div>

              <div className="p-5">
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1 leading-snug">{item.title}</h3>
                  <span className="text-sm text-gray-500">{item.category?.name || 'Uncategorized'}</span>
                </div>

                <div className="grid grid-cols-2 gap-3 border-y border-gray-100 py-4 mb-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-gray-400 uppercase tracking-widest">Price</span>
                    <span className="text-sm font-semibold text-gray-900">{item.price} DZ/day</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-gray-400 uppercase tracking-widest">Created</span>
                    <span className="text-sm font-semibold text-gray-900">
                      {new Date(item.created_at).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => handleView(item)}
                    className="flex-1 flex items-center justify-center gap-1 bg-gray-100 border border-gray-300 rounded-md py-2 text-sm font-medium text-gray-900 hover:bg-gray-200 transition-colors"
                  >
                    <Eye size={16} />
                    View
                  </button>
                  <button
                    onClick={() => handleEdit(item.product_id)}
                    className="flex-1 flex items-center justify-center gap-1 bg-gray-100 border border-gray-300 rounded-md py-2 text-sm font-medium text-gray-900 hover:bg-gray-200 transition-colors"
                  >
                    <Edit size={16} />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(item.product_id)}
                    className="flex-1 flex items-center justify-center gap-1 bg-red-50 border border-red-300 rounded-md py-2 text-sm font-medium text-red-600 hover:bg-red-100 hover:border-red-400 transition-colors"
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  )
}
