import { Component,input, inject, computed, OnInit, OnDestroy } from '@angular/core';
import { MotorcycleService } from '../services/motorcycle';
import {Highlight} from '../directives/highlight';
import {Saved} from '../services/saved';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  imports: [Highlight],
  selector: 'app-motorcycle-detail',
  styleUrl: './motorcycle-detail.css',
  templateUrl: './motorcycle-detail.html',
})
export class MotorcycleDetail implements OnInit, OnDestroy {
  id = input.required<string>();

  // Get the saved service
  protected savedService = inject(Saved);
  private motorcycleService = inject(MotorcycleService);
  private snackBar = inject(MatSnackBar);

  // Save or unsave and show a message
  protected toggleSaved(id: number): void {
    this.savedService.toggle(id);

    const message = this.savedService.isSaved(id) ? 'Motorcycle saved.' : 'Motorcycle unsaved.';

    this.snackBar.open(message, 'Close', {
      duration: 3000,
    });
  }



  motorcycle = computed(() =>
    this.motorcycleService
      .motorcycleList()
      .find((motorcycle) => motorcycle.id === Number(this.id())),
  );

  // Store the opening time
  private openedAt = 0;

  // Store the motorcycle title
  private motorcycleTitle = 'Unknown motorcycle';

  // LifeCycle
  ngOnInit(): void {
    this.openedAt = Date.now();

    const motorcycle = this.motorcycleService.getMotorcycle(Number(this.id()));

    if (motorcycle) {
      this.motorcycleTitle = motorcycle.title;
    }

    console.log('[lifecycle] opened:', this.motorcycleTitle);
  }

  ngOnDestroy(): void {
    const seconds = Math.round((Date.now() - this.openedAt) / 1000);

    console.log(`[lifecycle] closed: ${this.motorcycleTitle} after ${seconds} seconds`);
  }
}
