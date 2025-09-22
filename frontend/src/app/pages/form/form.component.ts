import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ConcertService } from '../../core/services/concert.service';
import { Concert } from '../../core/models/concert.model';

@Component({
  standalone: true,
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.css'],
  imports: [CommonModule, ReactiveFormsModule, RouterModule]
})
export class FormComponent {
  private fb = inject(FormBuilder);
  private service = inject(ConcertService);
  private route = inject(ActivatedRoute);

  // Non-nullable para evitar nulls
  form = this.fb.nonNullable.group({
    title: ['', Validators.required],
    artist: ['', Validators.required],
    date: ['', Validators.required], // YYYY-MM-DD
    time: [''],                      // HH:mm (opcional)
    venueName: ['', Validators.required],
    venueCity: ['', Validators.required],
    venueAddress: [''],
    price: 0,
    capacity: 0,
    available: 0,
    tags: ['']
  });

  constructor() {
    const slug = this.route.snapshot.paramMap.get('slug');
    if (slug) {
      this.service.get(slug).subscribe({
        next: (d: Concert) => {
          // Normaliza fecha y hora para inputs
          const date = d.date ? d.date.toString().slice(0, 10) : '';
          const time = d.time
            ? d.time.toString().slice(0, 5) // si viene "HH:mm:ss", corta a "HH:mm"
            : '';

          this.form.patchValue({
            title: d.title,
            artist: d.artist,
            date,
            time,
            venueName: d.venue?.name || '',
            venueCity: d.venue?.city || '',
            venueAddress: d.venue?.address || '',
            price: d.price ?? 0,
            capacity: d.capacity ?? 0,
            available: d.available ?? 0,
            tags: (d.tags || []).join(', ')
          });
        },
        error: (err) => {
          console.error('No se pudo cargar el concierto:', err);
          // opcional: redirigir al listado
          // this.router.navigate(['/home']);
        }
      });
    }
  }

  submit() {
    const v = this.form.getRawValue();

    const payload: Partial<Concert> = {
      title: v.title,
      artist: v.artist,
      date: v.date,
      time: v.time || undefined,
      venue: {
        name: v.venueName,
        city: v.venueCity,
        address: v.venueAddress || undefined
      },
      price: v.price,
      capacity: v.capacity || undefined,
      available: v.available || undefined,
      tags: (v.tags || '').split(',').map(t => t.trim()).filter(Boolean)
    };

    const slug = this.route.snapshot.paramMap.get('slug');
    if (slug) {
      this.service.update(slug, payload).subscribe({
        next: () => (window.location.href = '/home'),
        error: (err) => console.error('❌ Error al actualizar:', err)
      });
    } else {
      this.service.create(payload).subscribe({
        next: () => (window.location.href = '/home'),
        error: (err) => console.error('❌ Error al crear:', err)
      });
    }
  }
}
