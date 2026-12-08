import { Component, inject, input, effect, computed, viewChild, ElementRef, afterNextRender} from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { MotorcycleService } from '../services/motorcycle';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
  ],
  selector: 'app-motorcycle-form',
  styleUrl: './motorcycle-form.css',
  templateUrl: './motorcycle-form.html',
})
export class MotorcycleForm {
  // Check for spaces only
  noSpacesOnly(control: AbstractControl): ValidationErrors | null {
    const value = control.value;

    if (typeof value === 'string' && value.length > 0 && value.trim() === '') {
      return { spacesOnly: true };
    }
    return null;
  }

  // Check that brand and title are different
  differentBrandAndTitle(control: AbstractControl): ValidationErrors | null {
    const brand = control.get('brand')?.value;
    const title = control.get('title')?.value;

    if (brand && title && brand === title) {
      return { sameBrandAndTitle: true };
    }

    return null;
  }

  // Receive the motorcycle ID from the edit route
  id = input<string>();

  // Find the first input
  private firstField = viewChild<ElementRef<HTMLInputElement>>('firstField');

  // Check whether the form is editing a motorcycle
  protected isEditMode = computed(() => this.id() !== undefined);

  private fb = inject(FormBuilder);
  private motorcycleService = inject(MotorcycleService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  protected onSubmit(): void {
    // Stop if the form is invalid
    if (this.motorcycleForm.invalid) {
      return;
    }

    const formValue = this.motorcycleForm.getRawValue();

    // Keep the existing ID when editing, or create a new ID
    const id = this.isEditMode() ? Number(this.id()) : this.motorcycleService.nextId();

    if (this.isEditMode()) {
      // Update the existing motorcycle
      this.motorcycleService.updateMotorcycle({ id, ...formValue });

      this.snackBar.open('Motorcycle updated.', 'Close', {
        duration: 3000,
      });
    } else {
      // Add a new motorcycle
      this.motorcycleService.addMotorcycle({ id, ...formValue });

      this.snackBar.open('Motorcycle added.', 'Close', {
        duration: 3000,
      });
    }
    this.motorcycleForm.reset();

    // Open the saved motorcycle's details
    this.router.navigate(['/motorcycles', id]);
  }

  motorcycleForm = this.fb.nonNullable.group(
    {
      // brand must not be empty and must have at least 2 characters
      brand: ['', [Validators.required, Validators.minLength(2), this.noSpacesOnly]],
      title: ['', Validators.required],
      price: [0],
      category: ['motorcycle'],
      thumbnail: [''],
    },
    {
      validators: this.differentBrandAndTitle,
    },
  );

  constructor() {
    // The input is ready after rendering, but not in ngOnInit.
    afterNextRender(() => {
      this.firstField()?.nativeElement.focus();
    });

    // Fill the form when an edit ID is received
    effect(() => {
      const id = this.id();

      if (id === undefined) {
        this.motorcycleForm.reset();
        return;
      }

      const motorcycle = this.motorcycleService.getMotorcycle(Number(id));

      if (motorcycle) {
        this.motorcycleForm.patchValue(motorcycle);
      }
    });
  }
}
