import React, { useState, useEffect } from 'react';
import { Store } from '@/types';
import { getStorageItem } from '@/api/mockData';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Search } from 'lucide-react';
import { RatingStars } from '@/components/shared/RatingStars';
import { motion } from 'framer-motion';

export function StoreListing() {
  const [stores, setStores] = useState<Store[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    setStores(getStorageItem<Store[]>('stores', []));
  }, []);

  const filteredStores = stores.filter(store => 
    store.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    store.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Stores</h1>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search stores..." 
            className="pl-9"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStores.length === 0 ? (
          <div className="col-span-full py-12 text-center text-muted-foreground">
            No stores found matching your search.
          </div>
        ) : (
          filteredStores.map((store, i) => (
            <motion.div
              key={store.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full flex flex-col">
                <CardHeader>
                  <CardTitle>{store.name}</CardTitle>
                  <CardDescription className="line-clamp-1">{store.address}</CardDescription>
                </CardHeader>
                <CardContent className="mt-auto pt-4 flex items-center justify-between border-t">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium mb-1">Rating</span>
                    <RatingStars rating={store.averageRating} size="sm" />
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-bold">{store.averageRating}</span>
                    <p className="text-xs text-muted-foreground">({store.totalRatings} reviews)</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
