import { Injectable, signal, effect } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Saved {
  // Key for saved IDs in localStorage
  private storageKey = 'motorcycleApp.saved';
  // Store saved IDs, load Id's read them from local storage
  private ids = signal<number[]>(this.loadIds());

  // Read saved IDs
  private loadIds(): number[] {
    try {
      // Read the stored text by getItem
      const stored = localStorage.getItem(this.storageKey);

      if (stored === null) {
        return [];
      }

      // Change the text to array
      const ids: unknown = JSON.parse(stored);

      if (Array.isArray(ids) && ids.every((id) => typeof id === 'number' && Number.isFinite(id))) {
        return ids;
      }

      return [];
    } catch {
      return [];
    }
  }

  constructor() {
    // Save IDs when they change. It's following the this.ids() values
    effect(() => {
      const ids = this.ids();

      try {
        // Local Storage store only strings, so we convert the array to a string by JSON
        localStorage.setItem(this.storageKey, JSON.stringify(ids));
      } catch {
        console.log('Could not save the IDs.');
      }
    });
  }

  // Share saved IDs
  readonly savedIds = this.ids.asReadonly();

  // Save or unsave an item
  toggle(id: number): void {
    this.ids.update((ids) => {
      if (ids.includes(id)) {
        return ids.filter((savedId) => savedId !== id);
      }

      return [...ids, id];
    });
  }

  // Check if an item is saved
  isSaved(id: number): boolean {
    return this.ids().includes(id);
  }
}
