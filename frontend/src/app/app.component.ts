import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, MatToolbarModule, MatButtonModule, MatIconModule],
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {
  isDark = false;

  ngOnInit(): void {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark' || saved === 'light') {
      this.applyTheme(saved);
    } else {
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      this.applyTheme(prefersDark ? 'dark' : 'light');
    }
  }

  toggleTheme() {
    this.applyTheme(this.isDark ? 'light' : 'dark');
  }

  private applyTheme(theme: 'light' | 'dark') {
    this.isDark = theme === 'dark';
    const root = document.documentElement;
    if (this.isDark) {
      root.setAttribute('data-theme', 'dark');
    } else {
      if (root.getAttribute('data-theme')) root.removeAttribute('data-theme');
    }
    localStorage.setItem('theme', theme);
  }
}
