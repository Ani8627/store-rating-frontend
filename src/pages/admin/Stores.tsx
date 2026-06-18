import React, { useEffect, useState } from 'react';
import { getStorageItem } from '@/api/mockData';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/Table';

export default function Stores() {
  const [stores, setStores] = useState<any[]>([]);
  const [ratings, setRatings] = useState<any[]>([]);

  useEffect(() => {
    const storesData = getStorageItem('stores', []);
    const ratingsData = getStorageItem('ratings', []);
    setStores(storesData);
    setRatings(ratingsData);
  }, []);

  const getAverageRating = (storeId: string) => {
    const storeRatings = ratings.filter((r: any) => r.storeId === storeId);
    if (storeRatings.length === 0) return 'N/A';
    const sum = storeRatings.reduce((acc: number, curr: any) => acc + curr.rating, 0);
    return (sum / storeRatings.length).toFixed(1);
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Stores Management</h1>
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Store Name</TableHead>
              <TableHead>Owner ID</TableHead>
              <TableHead>Avg Rating</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {stores.length > 0 ? (
              stores.map((store: any) => (
                <TableRow key={store.id}>
                  <TableCell>{store.id}</TableCell>
                  <TableCell>{store.name}</TableCell>
                  <TableCell>{store.ownerId}</TableCell>
                  <TableCell>{getAverageRating(store.id)}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-4">
                  No stores found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
