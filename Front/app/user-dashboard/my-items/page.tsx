"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Package, PlusCircle, Loader2, Pencil } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/context/AuthContext"
import { itemAPI, getUploadUrl } from "@/lib/api"
import { Item } from "@/types/item"
import { toast } from "sonner"
import Link from "next/link"

function MyItemsContent({ items, loading, refreshItems }: { items: Item[], loading: boolean, refreshItems: () => void }) {
  const [localItems, setLocalItems] = useState<Item[]>(items);

  useEffect(() => {
    setLocalItems(items);
  }, [items]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Items</h1>
          <p className="text-muted-foreground">Manage your listed items</p>
        </div>
        <Button asChild>
          <Link href="/user-dashboard/add-item">
            <PlusCircle className="h-4 w-4 mr-2" />
            Add New Item
          </Link>
        </Button>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {localItems.map((item) => (
            <Card key={item.id}>
              <CardContent className="p-4 space-y-3">
                <div className="aspect-video rounded-lg overflow-hidden bg-muted">
                  <img
                    src={getUploadUrl(item.photos?.[0]?.url)}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold line-clamp-1">{item.title}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-primary">DZD {item.dailyPrice}/day</span>
                    <Badge variant={item.isAvailable ? "default" : "secondary"}>{item.isAvailable ? "Active" : "Inactive"}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{item.totalRentals} total rentals</p>
                  <div className="flex gap-2 pt-2">
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent" asChild>
                      <Link href={`/user-dashboard/edit-item/${item.id}`}>
                        <Pencil className="h-3 w-3 mr-1" />
                        Edit
                      </Link>
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent" asChild>
                      <Link href={`/item/${item.id}`}>
                        View
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

export default function UserDashboardMyItems() {
  const { user } = useAuth();

  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch items
  useEffect(() => {
    if (!user) return;

    const fetchData = async () => {
      try {
        // Fetch user's items
        const itemsResponse = await itemAPI.getMyItems();
        // Backend returns { success: true, data: { items } }
        setItems(itemsResponse.data?.items || itemsResponse.data || []);
      } catch (error) {
        console.error('Error fetching items:', error);
        toast.error('Failed to load items');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  const refreshItems = async () => {
    try {
      const itemsResponse = await itemAPI.getMyItems();
      setItems(itemsResponse.data?.items || itemsResponse.data || []);
      toast.success('Items refreshed successfully');
    } catch (error) {
      console.error('Error refreshing items:', error);
      toast.error('Failed to refresh items');
    }
  };

  return (
    <MyItemsContent items={items} loading={loading} refreshItems={refreshItems} />
  );
}