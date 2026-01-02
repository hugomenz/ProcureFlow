import { Component, Input } from '@angular/core';
import { BomItemStatus } from '../../core/models';

/**
 * Displays a status chip with appropriate color coding.
 */
@Component({
  selector: 'app-status-chip',
  template: `
    <span class="status-chip" [ngClass]="statusClass" [attr.aria-label]="'Status: ' + status">
      {{ status }}
    </span>
  `,
  styles: [`
    .status-chip {
      display: inline-block;
      padding: 4px 12px;
      border-radius: 16px;
      font-size: 12px;
      font-weight: 500;
      text-transform: uppercase;
    }
    .status-pending {
      background-color: #fff3e0;
      color: #e65100;
    }
    .status-requested {
      background-color: #e3f2fd;
      color: #1565c0;
    }
    .status-ordered {
      background-color: #e8f5e9;
      color: #2e7d32;
    }
    .status-confirmed {
      background-color: #f3e5f5;
      color: #7b1fa2;
    }
    .status-in-transit {
      background-color: #fff8e1;
      color: #f9a825;
    }
    .status-received {
      background-color: #e8f5e9;
      color: #1b5e20;
    }
    :host-context(.dark-theme) .status-pending {
      background-color: rgba(255, 152, 0, 0.2);
    }
    :host-context(.dark-theme) .status-requested {
      background-color: rgba(33, 150, 243, 0.2);
    }
    :host-context(.dark-theme) .status-ordered {
      background-color: rgba(76, 175, 80, 0.2);
    }
    :host-context(.dark-theme) .status-confirmed {
      background-color: rgba(156, 39, 176, 0.2);
    }
    :host-context(.dark-theme) .status-in-transit {
      background-color: rgba(255, 193, 7, 0.2);
    }
    :host-context(.dark-theme) .status-received {
      background-color: rgba(76, 175, 80, 0.3);
    }
  `]
})
export class StatusChipComponent {
  @Input() status: BomItemStatus | string = 'Pending';

  get statusClass(): string {
    const statusLower = this.status.toLowerCase().replace(/\s+/g, '-');
    return `status-${statusLower}`;
  }
}
