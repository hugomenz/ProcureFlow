import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  /**
   * Title of the application displayed in the toolbar.
   */
  title = 'ProcureFlow';

  /**
   * Whether dark mode is currently enabled.
   */
  isDarkTheme = false;

  /**
   * Toggle between light and dark themes by adding/removing a CSS class on the body.
   */
  toggleTheme(): void {
    this.isDarkTheme = !this.isDarkTheme;
    const body = document.body;
    if (this.isDarkTheme) {
      body.classList.add('dark-theme');
    } else {
      body.classList.remove('dark-theme');
    }
  }
}