import { Component, Input } from '@angular/core';

/**
 * Displays an empty state message when no data is available.
 */
@Component({
  selector: 'app-empty-state',
  template: `
    <div class="empty-state" role="status" aria-live="polite">
      <mat-icon class="empty-icon">{{ icon }}</mat-icon>
      <h3>{{ title }}</h3>
      <p>{{ message }}</p>
    </div>
  `,
  styles: [`
    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 48px 24px;
      text-align: center;
      opacity: 0.7;
    }
    .empty-icon {
      font-size: 64px;
      width: 64px;
      height: 64px;
      margin-bottom: 16px;
      color: #9e9e9e;
    }
    h3 {
      margin: 0 0 8px 0;
      font-weight: 500;
    }
    p {
      margin: 0;
      color: #757575;
    }
    :host-context(.dark-theme) p {
      color: #bdbdbd;
    }
  `]
})
export class EmptyStateComponent {
  @Input() icon = 'inbox';
  @Input() title = 'No items';
  @Input() message = 'There are no items to display.';
}
