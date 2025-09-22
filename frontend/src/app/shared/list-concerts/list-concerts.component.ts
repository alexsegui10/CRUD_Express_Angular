import { Component, OnInit, inject } from '@angular/core';
import { NgIf, NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';

import { ConcertService } from '../../core/services/concert.service';
import { Concert } from '../../core/models/concert.model';

@Component({
  selector: 'app-list-concerts',
  standalone: true,
  templateUrl: './list-concerts.component.html',
  styleUrls: ['./list-concerts.component.css'],
  // Importa explícitamente las directives/pipes que usas en el template
  imports: [NgIf, NgFor, RouterLink, CurrencyPipe],
})
export class ListConcertsComponent implements OnInit {
  private service = inject(ConcertService);

  q = '';
  items: Concert[] = [];
  total = 0;

  ngOnInit(): void { this.load(); }

  onSearch(term: string) {
    this.q = term?.trim() ?? '';
    this.load();
  }

  load() {
    this.service.list({ q: this.q }).subscribe(res => {
      this.items = res.items ?? [];
      this.total = res.total ?? this.items.length;
    });
  }

  remove(slug?: string) {
    if (!slug) return;
    if (!confirm('¿Seguro que deseas borrar este concierto?')) return;
    this.service.remove(slug).subscribe({
      next: () => this.load(),
      error: () => alert('No se pudo eliminar.')
    });
  }
}
