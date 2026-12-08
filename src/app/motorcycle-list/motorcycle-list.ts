import { Component, computed, inject, signal, effect } from '@angular/core';
import { MotorcycleListItem } from '../motorcycle-list-item/motorcycle-list-item';
import { MotorcycleEvent } from '../shared/models/motorcycle-event';
import { MotorcycleService} from '../services/motorcycle';
import { DecimalPipe} from '@angular/common';
import {Highlight} from '../directives/highlight';
import {Saved} from '../services/saved';
import { RouterLink } from '@angular/router';

@Component({
  imports: [MotorcycleListItem, DecimalPipe, Highlight, RouterLink],
  selector: 'app-motorcycle-list',
  styleUrl: './motorcycle-list.css',
  templateUrl: './motorcycle-list.html',
})
export class MotorcycleList {
  // Replaced with Motorcycle array item
  private motorcycleService = inject(MotorcycleService);





  // Saved motorcycle lists
  private savedService = inject(Saved);
  // Find saved motorcycles
  savedMotorcycles = computed(() => {
    const savedIds = this.savedService.savedIds();

    return this.motorcycleService
      .motorcycleList()
      .filter((motorcycle) => savedIds.includes(motorcycle.id));
  });




  motorcycleList = this.motorcycleService.motorcycleList;

  isLoading = this.motorcycleService.isLoading;
  error = this.motorcycleService.error;

  filteredMotorcycles = this.motorcycleService.filteredMotorcycles;
  filteredMotorcycleCount = this.motorcycleService.filteredMotorcycleCount;

  // Console motorcycle click event
  onMotorcycleClicked(event: MotorcycleEvent) {
    console.log(event);
    // Remove the motorcycle
    this.motorcycleService.removeMotorcycle(event.id);
  }





  // Key for the search text
  private searchKey = 'motorcycleApp.search';
  // Load the search text
  searchText = signal(this.loadSearch());
  // Read the search text
  private loadSearch(): string {
    try {
      const stored = localStorage.getItem(this.searchKey);

      if (stored === null) {
        return '';
      }

      const text: unknown = JSON.parse(stored);

      return typeof text === 'string' ? text : '';
    } catch {
      return '';
    }
  }

  constructor() {
    // Save the search text
    effect(() => {
      const text = this.searchText();

      try {
        localStorage.setItem(this.searchKey, JSON.stringify(text));
      } catch {
        console.log('Could not save the search text.');
      }
    });
  }

  // Find matching motorcycles
  searchedMotorcycles = computed(() => {
    const search = this.searchText().trim().toLowerCase();

    return this.motorcycleService
      .motorcycleList()
      .filter((motorcycle) => motorcycle.title.toLowerCase().includes(search));
  });
}
