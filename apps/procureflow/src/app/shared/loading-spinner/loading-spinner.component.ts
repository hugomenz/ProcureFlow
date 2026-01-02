import { Component, Input } from '@angular/core';

/**
 * Displays a loading spinner with optional message.
 */
@Component({
  selector: 'app-loading-spinner',
  template: `
    <div class="loading-container" role="status" aria-live="polite">
      <mat-spinner [diameter]="diameter"></mat-spinner>
      <span *ngIf="message" class="loading-message">{{ message }}</span>
    </div>
  `,
  styles: [`
    .loading-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 32px;
    }
    .loading-message {
      margin-top: 16px;
      color: #757575;
    }
    :host-context(.dark-theme) .loading-message {
      color: #bdbdbd;
    }
  `]
})
export class LoadingSpinnerComponent {
  @Input() diameter = 40;
  @Input() message = '';
}
