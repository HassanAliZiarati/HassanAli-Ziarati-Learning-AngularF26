import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { EditGuardService } from './services/edit-guard';
import {LoadingService} from './services/loading';
import {ErrorService} from './services/error';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  imports: [
    RouterOutlet,
    RouterLink,
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatButtonModule,
    MatIconModule,
  ],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
  standalone: true,
})
export class App {
  // Watch for phone-sized screens
  private breakpointObserver = inject(BreakpointObserver);
  protected handset = toSignal(this.breakpointObserver.observe(Breakpoints.Handset));

  // Get the guard service
  protected editGuardService = inject(EditGuardService);
  // Get the loading service
  protected loadingService = inject(LoadingService);
  // Get error service
  protected errorService = inject(ErrorService);
}


