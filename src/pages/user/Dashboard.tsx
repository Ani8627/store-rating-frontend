import React, { useEffect, useState } from 'react';
import { useAuth } from '@/store';
import { Store, Rating } from '@/types';
import { getStorageItem } from '@/api/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Store as StoreIcon, Star, Clock } from 'lucide-react';
import { RatingStars } from '@/components/shared/RatingStars';

export function UserDashboard() {
  const { user } = useAuth();
  const [recentRatings, setRecentRatings] = useState<Rating[]>([]);
  const [totalStores, setTotalStores] = useState(0);

  useEffect(() => {
    const ratings = getStorageItem<Rating[]>('ratings', []);
    const stores = getStorageItem<Store[]>('stores', []);
    
    const userRatings = ratings.filter(r => r.userId === user?.id)
                               .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    
    setRecentRatings(userRatings.slice(0, 5));
    setTotalStores(stores.length);
  }, [user]);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Welcome, {user?.name}</h1>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">My Ratings</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{recentRatings.length}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Stores Available</CardTitle>
            <StoreIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalStores}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Member Since</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {new Date(user?.createdAt || '').getFullYear()}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Ratings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentRatings.length === 0 ? (
                <p className="text-sm text-muted-foreground">You haven't rated any stores yet.</p>
              ) : (
                recentRatings.map((rating) => {
                  const storeName = getStorageItem<Store[]>('stores', []).find(s => s.id === rating.storeId)?.name || 'Unknown Store';
                  return (
                    <div key={rating.id} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                      <div>
                        <p className="font-medium">{storeName}</p>
                        <p className="text-xs text-muted-foreground">{new Date(rating.createdAt).toLocaleDateString()}</p>
                      </div>
                      <RatingStars rating={rating.score} size="sm" />
                    </div>
                  );
                })
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
