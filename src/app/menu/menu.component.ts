import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { MenuData } from '../models/menu.model';
import { MenuService } from '../services/menu.service';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop'; // Important import

@Component({
  selector: 'app-menu',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css',
})
export class MenuComponent {
  menuService = inject(MenuService);
  searchControl = new FormControl('');
  searchQuery = signal('');
  activeCategoryId = signal<string | null>(null);
  menu = toSignal(this.menuService.getMenu(), { initialValue: null });
  storeInfo = toSignal(this.menuService.getStoreInfo(), { initialValue: null });

  constructor() {
    // 2. Keep the search signal in sync with the input
    this.searchControl.valueChanges.subscribe((v) =>
      this.searchQuery.set(v || '')
    );
  }

  filteredMenu = computed(() => {
  const data = this.menu(); // The signal from toSignal
  const q = this.searchQuery().trim().toLowerCase();
  const currentCat = this.activeCategoryId(); // This will hold the category name string

  if (!data) return [];

  return data.menu_categories
    .map((cat: any) => {
      // 1. Check if this category matches the active filter
      const isSelectedCategory = currentCat ? cat.category === currentCat : true;

      // 2. If it's not the selected category, return empty items for this cat
      if (!isSelectedCategory) {
        return { ...cat, items: [] };
      }

      // 3. Filter items within the category by search query
      const filteredItems = cat.items.filter((item: any) => {
        const nameMatch = item.name.toLowerCase().includes(q);
        
        // Optional: Search in description too if it exists
        const descMatch = item.description 
          ? item.description.toLowerCase().includes(q) 
          : false;

        return nameMatch || descMatch;
      });

      return { ...cat, items: filteredItems };
    })
    .filter((cat: any) => cat.items.length > 0); // Remove categories with no matching items
});
}
