import { Injectable, signal, computed, effect, inject } from '@angular/core';
import {Motorcycle} from '../shared/models/motorcycle';
import { MOTORCYCLE_CONFIG } from '../shared/config/motorcycle-config';
import { HttpClient} from '@angular/common/http';


@Injectable()
export class MotorcycleService {
  private motorcycles = signal<Motorcycle[]>([]);

  private config = inject(MOTORCYCLE_CONFIG);
  // HttpClient request
  private http = inject(HttpClient);
  // loading status
  readonly isLoading = signal(false);
  // Error message
  readonly error = signal<string | null>(null);
  //ID for adding motorcycle locally
  private nextLocalID = -1;

  // Signals for Pagination
  // Current page, starting from zero
  readonly pageIndex = signal(0);
  // Number of motorcycles per page
  readonly pageSize = signal(2);
  // Total number of matching motorcycles
  readonly totalMotorcycles = signal(0);

  readonly motorcycleList = this.motorcycles.asReadonly();

  // Creating add method to the array
  addMotorcycle(newMotorcycle: Motorcycle) {
    this.motorcycles.update((list) => [...list, newMotorcycle]);
  }

  // Filter motorcycle by category
  readonly filteredMotorcycles = computed(() =>
    this.motorcycles().filter((motorcycle) => motorcycle.category === this.config.defaultCategory),
  );

  // Show the number of filtered list
  readonly filteredMotorcycleCount = computed(() => this.filteredMotorcycles().length);

  // count the motorcycle numbers
  constructor() {
    this.loadMotorcycles();

    effect(() => {
      console.log('Motorcycle count:', this.motorcycles().length);
    });
  }

  // Delete motorcycle by click method
  removeMotorcycle(id: number): void {
    this.motorcycles.update((list) => list.filter((motorcycle) => motorcycle.id !== id));
  }

  // Find a motorcycle by its ID
  getMotorcycle(id: number): Motorcycle | undefined {
    return this.motorcycles().find((motorcycle) => motorcycle.id === id);
  }

  // Replace the motorcycle with the matching ID
  updateMotorcycle(updated: Motorcycle): void {
    this.motorcycles.update((list) =>
      list.map((motorcycle) => (motorcycle.id === updated.id ? updated : motorcycle)),
    );
  }

  // Create a local ID
  nextId(): number {
    const id = this.nextLocalID;
    this.nextLocalID = this.nextLocalID - 1;
    return id;
  }




  // Load a page or search within the motorcycle category
  loadMotorcycles(searchText: string = ''): void {
    this.isLoading.set(true);
    this.error.set(null);

    const search = searchText.trim().toLowerCase();
    const pageSize = this.pageSize();
    const start = this.pageIndex() * pageSize;

    this.http
      .get<{ products: Motorcycle[]; total: number }>(
        `${this.config.apiBaseUrl}/products/category/motorcycle`,
        {
          params: {
            limit: search ? 0 : pageSize,
            skip: search ? 0 : start,
          },
        },
      )
      .subscribe({
        next: (response) => {
          if (search) {
            const matches = response.products.filter((motorcycle) =>
              motorcycle.title.toLowerCase().includes(search),
            );

            this.motorcycles.set(matches.slice(start, start + pageSize));
            this.totalMotorcycles.set(matches.length);
          } else {
            this.motorcycles.set(response.products);
            this.totalMotorcycles.set(response.total);
          }

          this.isLoading.set(false);
        },
        error: () => {
          this.error.set('Could not load motorcycles');
          this.isLoading.set(false);
        },
      });
  }
}
