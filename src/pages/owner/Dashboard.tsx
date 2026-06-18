import React, { useState, useEffect } from 'react';
import { useAuth } from '@/store';
import { Store, Rating, User } from '@/types';
import { getStorageItem } from '@/api/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Star, Users } from 'lucide-react';
import { RatingStars } from '@/components/shared/RatingStars';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export function OwnerDashboard() {
  const { user } = useAuth();
  const [store, setStore] = useState<Store | null>(null);
  const [ratings, setRatings] = useState<Rating[]>([]);
  const [usersMap, setUsersMap] = useState<Record<string, string>>({});

  useEffect(() => {
    const allStores = getStorageItem<Store[]>('stores', []);
    const myStore = allStores.find(s => s.ownerId === user?.id);
    
    if (myStore) {
      setStore(myStore);
      const allRatings = getStorageItem<Rating[]>('ratings', []);
      const myRatings = allRatings.filter(r => r.storeId === myStore.id);
      setRatings(myRatings.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));

      const allUsers = getStorageItem<User[]>('users', []);
      const map: Record<string, string> = {};
      allUsers.forEach(u => map[u.id] = u.name);
      setUsersMap(map);
    }
  }, [user]);

  if (!store) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <h2 className="text-2xl font-bold mb-2">No Store Found</h2>
        <p className="text-muted-foreground">You haven't registered a store yet. Please contact admin.</p>
      </div>
    );
  }

  // Distribution Data
  const distribution = [5, 4, 3, 2, 1].map(score => ({
    name: `${score} Stars`,
    count: ratings.filter(r => r.score === score).length
  }));

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Dashboard - {store.name}</h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Rating</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold flex items-center gap-2">
              {store.averageRating} <RatingStars rating={store.averageRating} size="sm" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Reviews</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{store.totalRatings}</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Ratings Distribution</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={distribution} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: 'var(--radius)' }}
                  itemStyle={{ color: 'hsl(var(--foreground))' }}
                />
                <Bar dataKey="count" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Reviews</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {ratings.slice(0, 5).map(rating => (
                <div key={rating.id} className="border-b pb-4 last:border-0 last:pb-0">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">{usersMap[rating.userId] || 'Anonymous'}</span>
                    <RatingStars rating={rating.score} size="sm" />
                  </div>
                  {rating.review && (
                    <p className="text-sm text-muted-foreground italic">"{rating.review}"</p>
                  )}
                  <span className="text-xs text-muted-foreground mt-2 block">
                    {new Date(rating.createdAt).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
