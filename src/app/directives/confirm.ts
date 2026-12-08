import { Directive, inject, input, output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialog } from '../confirm-dialog/confirm-dialog';
@Directive({
  selector: '[appConfirm]',
  host: {
    '(click)': 'askForConfirmation()',
  },
})
export class Confirm {
  private dialog = inject(MatDialog);

  // Set the question
  question = input('Delete this motorcycle?', { alias: 'appConfirm' });

  // Send the confirmation
  confirmed = output<void>();

  // Open the confirmation dialog
  askForConfirmation(): void {
    const dialogRef = this.dialog.open(ConfirmDialog, {
      data: this.question(),
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === true) {
        this.confirmed.emit();
      }
    });
  }
}
