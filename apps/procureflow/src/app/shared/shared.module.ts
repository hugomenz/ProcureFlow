import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// Angular Material imports
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatTableModule } from '@angular/material/table';
import { MatTabsModule } from '@angular/material/tabs';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatBadgeModule } from '@angular/material/badge';

import { StatusChipComponent } from './status-chip/status-chip.component';
import { EmptyStateComponent } from './empty-state/empty-state.component';
import { LoadingSpinnerComponent } from './loading-spinner/loading-spinner.component';
import { SearchInputComponent } from './search-input/search-input.component';

const MATERIAL_MODULES = [
  MatCardModule,
  MatChipsModule,
  MatIconModule,
  MatButtonModule,
  MatProgressSpinnerModule,
  MatProgressBarModule,
  MatInputModule,
  MatFormFieldModule,
  MatTableModule,
  MatTabsModule,
  MatTooltipModule,
  MatDialogModule,
  MatSnackBarModule,
  MatBadgeModule,
];

@NgModule({
  declarations: [
    StatusChipComponent,
    EmptyStateComponent,
    LoadingSpinnerComponent,
    SearchInputComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    ...MATERIAL_MODULES,
  ],
  exports: [
    CommonModule,
    FormsModule,
    ...MATERIAL_MODULES,
    StatusChipComponent,
    EmptyStateComponent,
    LoadingSpinnerComponent,
    SearchInputComponent,
  ],
})
export class SharedModule {}
