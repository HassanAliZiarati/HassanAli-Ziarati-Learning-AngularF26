import { Directive, input, signal } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  host: {
    // When the mouse goes over the element the value equals to true
    '(mouseenter)': 'isHovered.set(true)',
    // When the mouse leaves the element the value equals to false
    '(mouseleave)': 'isHovered.set(false)',
    // When the mouse is over the element change the color()
    '[style.backgroundColor]': 'isHovered() ? (color() || "lightyellow") : null',
  },
})
export class Highlight {
  // Set the highlight color
  color = input('lightyellow', { alias: 'appHighlight' });

  // Track the mouse
  isHovered = signal(false);
}
