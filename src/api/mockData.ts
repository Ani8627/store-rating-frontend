import { User, Store, Rating } from '@/types';

// Deterministic random for consistent mock data
let seed = 12345;
function random() {
  const x = Math.sin(seed++) * 10000;
  return x - Math.floor(x);
}

function randomInt(min: number, max: number) {
  return Math.floor(random() * (max - min + 1)) + min;
}

function randomItem<T>(arr: T[]): T {
  return arr[randomInt(0, arr.length - 1)];
}

const firstNames = ['James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda', 'William', 'Elizabeth', 'David', 'Barbara', 'Richard', 'Susan', 'Joseph', 'Jessica', 'Thomas', 'Sarah', 'Charles', 'Karen'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin'];

export const mockUsers: User[] = [
  { id: 'admin-1', name: 'Admin Super', email: 'admin@rating.com', role: 'ADMIN', createdAt: '2023-01-01T00:00:00Z', avatarUrl: 'https://i.pravatar.cc/150?u=admin-1' }
];

// Generate 5 Owners
for (let i = 1; i <= 5; i++) {
  const name = `${randomItem(firstNames)} ${randomItem(lastNames)}`;
  mockUsers.push({
    id: `owner-${i}`,
    name,
    email: `owner${i}@rating.com`,
    role: 'STORE_OWNER',
    createdAt: new Date(Date.now() - randomInt(10000000000, 30000000000)).toISOString(),
    avatarUrl: `https://i.pravatar.cc/150?u=owner-${i}`
  });
}

// Generate 20 Users
for (let i = 1; i <= 20; i++) {
  const name = `${randomItem(firstNames)} ${randomItem(lastNames)}`;
  mockUsers.push({
    id: `user-${i}`,
    name,
    email: `user${i}@rating.com`,
    role: 'USER',
    createdAt: new Date(Date.now() - randomInt(1000000000, 20000000000)).toISOString(),
    avatarUrl: `https://i.pravatar.cc/150?u=user-${i}`
  });
}

const storeNames = ['Tech Haven', 'Coffee Corner', 'Book Nook', 'Gadget Galaxy', 'Fresh Eats', 'Style Studio', 'Auto Ace', 'Fitness First', 'Green Garden', 'Home Hub'];
const streets = ['Main St', 'Oak Ave', 'Pine Ln', 'Maple Dr', 'Cedar Blvd'];

export const mockStores: Store[] = [];
// Generate 10 Stores
for (let i = 1; i <= 10; i++) {
  const ownerId = `owner-${randomInt(1, 5)}`;
  mockStores.push({
    id: `store-${i}`,
    ownerId,
    name: storeNames[i - 1],
    email: `contact@store${i}.com`,
    address: `${randomInt(100, 999)} ${randomItem(streets)}, Cityville`,
    averageRating: 0, // Will compute later
    totalRatings: 0,
    createdAt: new Date(Date.now() - randomInt(5000000000, 15000000000)).toISOString()
  });
}

const reviews = ['Great place!', 'Okay experience.', 'Will come back.', 'Not my favorite.', 'Excellent service!'];

export const mockRatings: Rating[] = [];
// Generate 100 Ratings
for (let i = 1; i <= 100; i++) {
  const storeId = `store-${randomInt(1, 10)}`;
  const userId = `user-${randomInt(1, 20)}`;
  
  // Ensure a user only rates a store once in this mock set for simplicity, though collision might happen
  mockRatings.push({
    id: `rating-${i}`,
    storeId,
    userId,
    score: randomInt(2, 5), // mostly positive
    review: random() > 0.5 ? randomItem(reviews) : undefined,
    createdAt: new Date(Date.now() - randomInt(0, 5000000000)).toISOString()
  });
}

// Update Store averages
mockStores.forEach(store => {
  const storeRatings = mockRatings.filter(r => r.storeId === store.id);
  store.totalRatings = storeRatings.length;
  if (store.totalRatings > 0) {
    store.averageRating = Number((storeRatings.reduce((sum, r) => sum + r.score, 0) / store.totalRatings).toFixed(1));
  }
});

// Local storage helpers
export const getStorageItem = <T>(key: string, fallback: T): T => {
  const item = localStorage.getItem(key);
  if (item) {
    try { return JSON.parse(item); } catch { return fallback; }
  }
  return fallback;
};

export const setStorageItem = <T>(key: string, value: T) => {
  localStorage.setItem(key, JSON.stringify(value));
};

// Initialize local storage if empty
if (!localStorage.getItem('stores')) {
  setStorageItem('stores', mockStores);
}
if (!localStorage.getItem('users')) {
  setStorageItem('users', mockUsers);
}
if (!localStorage.getItem('ratings')) {
  setStorageItem('ratings', mockRatings);
}
