import { Directive, input, output, signal } from '@angular/core';

@Directive({
  selector: '[appConfirm]',
  host: {
    '(click)': 'askForConfirmation()',
  },
})
export class Confirm {
  // Set the question
  question = input('Delete this motorcycle?', { alias: 'appConfirm' });

  // Send the confirmation
  confirmed = output<void>();

  //Ask before Deleting If click okey the event will send
  askForConfirmation(): void {
    if (confirm(this.question())) {
      this.confirmed.emit();
    }
  }
}
