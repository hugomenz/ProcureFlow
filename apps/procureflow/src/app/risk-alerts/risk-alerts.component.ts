import { Component, OnInit } from '@angular/core';
import { ApiService } from '../core/api.service';
import { NotificationService } from '../core/notification.service';
import { BomItem, RiskAlert } from '../core/models';

/**
 * Panel displaying items that need attention due to long lead times
 * or pending status close to project due dates.
 */
@Component({
  selector: 'app-risk-alerts',
  templateUrl: './risk-alerts.component.html',
  styleUrls: ['./risk-alerts.component.scss']
})
export class RiskAlertsComponent implements OnInit {
  alerts: RiskAlert[] = [];
  loading = true;
  error = false;

  constructor(
    private api: ApiService,
    private notification: NotificationService
  ) {}

  ngOnInit(): void {
    this.loadAlerts();
  }

  loadAlerts(): void {
    this.loading = true;
    this.error = false;
    
    this.api.getBomItems().subscribe({
      next: (items) => {
        this.alerts = this.computeRiskAlerts(items);
        this.loading = false;
      },
      error: (err) => {
        this.notification.error(err.message);
        this.loading = false;
        this.error = true;
      }
    });
  }

  /**
   * Compute risk alerts based on lead time and status.
   * Items with leadTimeWeeks >= 4 AND status == "Pending" or "Requested" are flagged.
   */
  private computeRiskAlerts(items: BomItem[]): RiskAlert[] {
    const alerts: RiskAlert[] = [];

    for (const item of items) {
      // Check for long lead time items that haven't been ordered
      if (item.leadTimeWeeks >= 4 && (item.status === 'Pending' || item.status === 'Requested')) {
        let severity: 'high' | 'medium' | 'low' = 'medium';
        let reason = `Long lead time (${item.leadTimeWeeks} weeks) - not yet ordered`;

        // High severity if lead time is very long
        if (item.leadTimeWeeks >= 8) {
          severity = 'high';
          reason = `Critical lead time (${item.leadTimeWeeks} weeks) - urgent action needed`;
        } else if (item.leadTimeWeeks >= 6) {
          severity = 'high';
          reason = `High lead time (${item.leadTimeWeeks} weeks) - order soon`;
        }

        alerts.push({ item, severity, reason });
      }
      // Flag pending items with any lead time
      else if (item.status === 'Pending' && item.leadTimeWeeks >= 2) {
        alerts.push({
          item,
          severity: 'low',
          reason: `Pending with ${item.leadTimeWeeks} week lead time`
        });
      }
    }

    // Sort by severity (high first)
    return alerts.sort((a, b) => {
      const order = { high: 0, medium: 1, low: 2 };
      return order[a.severity] - order[b.severity];
    });
  }

  get highCount(): number {
    return this.alerts.filter(a => a.severity === 'high').length;
  }

  get mediumCount(): number {
    return this.alerts.filter(a => a.severity === 'medium').length;
  }

  get lowCount(): number {
    return this.alerts.filter(a => a.severity === 'low').length;
  }
}
