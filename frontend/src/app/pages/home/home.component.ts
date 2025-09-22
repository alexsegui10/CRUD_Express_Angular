import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListConcertsComponent } from '../../shared/list-concerts/list-concerts.component';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  imports: [CommonModule, ListConcertsComponent]
})
export class HomeComponent {}
