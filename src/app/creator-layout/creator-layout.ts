import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-creator-layout',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './creator-layout.html',
  styleUrls: ['./creator-layout.scss']
})
export class CreatorLayout {
  logout() {
    localStorage.removeItem('foad_user');
    window.location.href = '/login';
  }
}
