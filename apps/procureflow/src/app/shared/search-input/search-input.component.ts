import { Component, EventEmitter, Input, Output } from '@angular/core';

/**
 * A reusable search input component.
 */
@Component({
  selector: 'app-search-input',
  template: `
    <mat-form-field appearance="outline" class="search-field">
      <mat-icon matPrefix>search</mat-icon>
      <input matInput
             [placeholder]="placeholder"
             [attr.aria-label]="ariaLabel"
             [(ngModel)]="value"
             (ngModelChange)="onSearch($event)">
      <button mat-icon-button
              matSuffix
              *ngIf="value"
              (click)="clear()"
              aria-label="Clear search">
        <mat-icon>close</mat-icon>
      </button>
    </mat-form-field>
  `,
  styles: [`
    .search-field {
      width: 100%;
      max-width: 400px;
    }
    :host {
      display: block;
    }
  `]
})
export class SearchInputComponent {
  @Input() placeholder = 'Search...';
  @Input() ariaLabel = 'Search';
  @Output() search = new EventEmitter<string>();

  value = '';

  onSearch(value: string): void {
    this.search.emit(value);
  }

  clear(): void {
    this.value = '';
    this.search.emit('');
  }
}
