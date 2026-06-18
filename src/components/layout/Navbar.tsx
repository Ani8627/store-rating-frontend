import React from 'react';
import { useAuth, useTheme } from '@/store';
import { Sun, Moon, Search } from 'lucide-react';
import { Input } from '@/components/ui/Input';

export function Navbar() {
  const { user } = useAuth();
  const { theme, setTheme } = useTheme();

  return (
    <header className="h-16 flex-shrink-0 border-b border-border bg-card flex items-center justify-between px-6">
      <div className="flex-1 max-w-md relative">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <Input 
          type="text" 
          placeholder="Search... (Ctrl+K)" 
          className="pl-9 bg-secondary/50 border-transparent focus-visible:bg-background"
        />
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="p-2 rounded-full hover:bg-secondary text-muted-foreground transition-colors"
        >
          {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
        
        <div className="flex items-center gap-3 pl-4 border-l border-border">
          <div className="flex flex-col items-end">
            <span className="text-sm font-medium leading-none mb-1">{user?.name}</span>
            <span className="text-xs text-muted-foreground leading-none">{user?.role}</span>
          </div>
          <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center overflow-hidden border border-primary/30">
            {user?.avatarUrl ? (
              <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
            ) : (
              <span className="text-primary text-sm font-bold">{user?.name?.charAt(0)}</span>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
