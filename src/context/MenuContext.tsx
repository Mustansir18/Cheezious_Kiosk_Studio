
"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect, useCallback } from 'react';
import type { MenuItem, MenuCategory } from '@/lib/types';

interface MenuData {
    items: MenuItem[];
    categories: MenuCategory[];
}

interface MenuContextType {
  menu: MenuData;
  isLoading: boolean;
  addCategory: (category: Omit<MenuCategory, 'id'>) => void;
  updateCategory: (category: MenuCategory) => void;
  deleteCategory: (id: string) => void;
  addItem: (item: Omit<MenuItem, 'id'>) => void;
  updateItem: (item: MenuItem) => void;
  deleteItem: (id: string) => void;
}

const MenuContext = createContext<MenuContextType | undefined>(undefined);

export const MenuProvider = ({ children }: { children: ReactNode }) => {
  const [menu, setMenu] = useState<MenuData>({ items: [], categories: [] });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchMenu = async () => {
      setIsLoading(true);
      try {
        const response = await fetch('/api/menu');
        if (!response.ok) {
          throw new Error('Failed to fetch menu');
        }
        const data = await response.json();
        setMenu({ items: data.menuItems, categories: data.menuCategories });
      } catch (error) {
        console.error("Could not load menu from API", error);
        // Optionally, set to some default/empty state
        setMenu({ items: [], categories: [] });
      } finally {
        setIsLoading(false);
      }
    };

    fetchMenu();
  }, []);


  const addCategory = useCallback((category: Omit<MenuCategory, 'id'>) => {
    // This would now be a POST request to /api/menu/categories
    throw new Error("Functionality not migrated to SQL yet.");
  }, []);

  const updateCategory = useCallback((updatedCategory: MenuCategory) => {
    // This would now be a PUT request to /api/menu/categories/:id
    throw new Error("Functionality not migrated to SQL yet.");
  }, []);

  const deleteCategory = useCallback((id: string) => {
    // This would now be a DELETE request to /api/menu/categories/:id
    throw new Error("Functionality not migrated to SQL yet.");
  }, []);

  const addItem = useCallback((item: Omit<MenuItem, 'id'>) => {
    // This would now be a POST request to /api/menu/items
    throw new Error("Functionality not migrated to SQL yet.");
  }, []);

  const updateItem = useCallback((updatedItem: MenuItem) => {
    // This would now be a PUT request to /api/menu/items/:id
    throw new Error("Functionality not migrated to SQL yet.");
  }, []);

  const deleteItem = useCallback((id: string) => {
    // This would now be a DELETE request to /api/menu/items/:id
    throw new Error("Functionality not migrated to SQL yet.");
  }, []);

  return (
    <MenuContext.Provider
      value={{
        menu,
        isLoading,
        addCategory,
        updateCategory,
        deleteCategory,
        addItem,
        updateItem,
        deleteItem,
      }}
    >
      {children}
    </MenuContext.Provider>
  );
};

export const useMenu = () => {
  const context = useContext(MenuContext);
  if (context === undefined) {
    throw new Error('useMenu must be used within a MenuProvider');
  }
  return context;
};
