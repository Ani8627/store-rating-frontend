import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '@/store';
import { cn } from '@/lib/utils';
import { 
  LayoutDashboard, 
  Users, 
  Store, 
  Star, 
  Settings,
  LogOut
} from 'lucide-react';

export function Sidebar() {
  const { user, logout } = useAuth();

  const getNavItems = () => {
    switch (user?.role) {
      case 'ADMIN':
        return [
          { name: 'Dashboard', to: '/admin', icon: LayoutDashboard },
          { name: 'Users Management', to: '/admin/users', icon: Users },
          { name: 'Stores Management', to: '/admin/stores', icon: Store },
        ];
      case 'STORE_OWNER':
        return [
          { name: 'Dashboard', to: '/owner', icon: LayoutDashboard },
        ];
      case 'USER':
      default:
        return [
          { name: 'Dashboard', to: '/user', icon: LayoutDashboard },
          { name: 'Stores', to: '/user/stores', icon: Store },
        ];
    }
  };

  const navItems = getNavItems();

  return (
    <aside className="w-64 flex-shrink-0 border-r border-border bg-card flex flex-col min-h-screen">
      <div className="h-16 flex items-center px-6 border-b border-border">
        <div className="flex items-center gap-2 text-primary font-bold text-xl tracking-tight">
          <Star className="w-6 h-6 fill-current" />
          <span>RateApp</span>
        </div>
      </div>

      <nav className="flex-1 py-6 px-3 flex flex-col gap-1">
        <div className="px-3 mb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Menu
        </div>
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.to}
            end={item.to === '/admin' || item.to === '/user' || item.to === '/owner'}
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
              isActive 
                ? "bg-primary/10 text-primary" 
                : "text-muted-foreground hover:bg-secondary hover:text-foreground"
            )}
          >
            <item.icon className="w-4 h-4" />
            {item.name}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-secondary cursor-pointer transition-colors" onClick={logout}>
          <LogOut className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm font-medium text-muted-foreground">Log out</span>
        </div>
      </div>
    </aside>
  );
}
