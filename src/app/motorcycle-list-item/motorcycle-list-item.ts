import { Component, input, output } from '@angular/core';
import {Motorcycle} from '../shared/models/motorcycle';
import { MotorcycleEvent } from '../shared/models/motorcycle-event';
import { RouterLink } from '@angular/router';
import { TitleCasePipe, CurrencyPipe } from '@angular/common';
import { CategoryLabelPipe } from '../pipes/category-label-pipe';
import { PriceLabelPipe} from '../pipes/price-label-pipe';
import {Confirm} from '../directives/confirm';
import {Highlight} from '../directives/highlight';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  imports: [RouterLink, TitleCasePipe, CurrencyPipe, CategoryLabelPipe, PriceLabelPipe, Confirm, MatCardModule, MatButtonModule],
  selector: 'app-motorcycle-list-item',
  styleUrl: './motorcycle-list-item.css',
  templateUrl: './motorcycle-list-item.html',



  hostDirectives: [
    {
      directive: Highlight,
      inputs: ['appHighlight: highlightColor'],
    },
  ],
})



export class MotorcycleListItem {
  //property that is receiving input from parent
  motorcycle = input.required<Motorcycle>();

  motorcycleClicked = output<MotorcycleEvent>();

  // Ready message to send from our method
  openMotorcycle(): void {
    this.motorcycleClicked.emit({
      id: this.motorcycle().id,
      action: 'opened',
    });
  }

  protected readonly alert = alert;
}
