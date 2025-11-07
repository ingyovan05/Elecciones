import { GeneroLabelPipe } from '../../shared/genero-label.pipe';
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';

@Component({
  selector: 'app-personas-list',
  standalone: true,
  imports: [
    CommonModule, FormsModule, RouterLink,
    MatTableModule, MatButtonModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatIconModule, MatPaginatorModule
  , GeneroLabelPipe],
  templateUrl: './personas-list.component.html'
})
export class PersonasListComponent implements OnInit {
  private api = inject(ApiService);
  personas: any[] = [];
  total = 0;
  page = 1;
  limit = 10;
  filtros: any = { cedula: '', nombre: '', genero: '' };
  displayedColumns: string[] = ['cedula','nombre','genero','ubicacion','corriente','acciones'];

  onPage(e: PageEvent) {
  const newSize = e.pageSize ?? this.limit;
  const sizeChanged = newSize !== this.limit;
  this.limit = newSize;
  localStorage.setItem('personas.pageSize', String(this.limit));
  this.page = sizeChanged ? 1 : ((e.pageIndex ?? 0) + 1);
  this.fetch();
}

  ngOnInit(): void {
  const saved = localStorage.getItem('personas.pageSize');
  const n = saved ? parseInt(saved, 10) : NaN;
  if (!Number.isNaN(n) && n > 0) this.limit = n;
  this.page = 1;
  this.fetch();
}

  onSubmit() {
    this.page = 1;
    this.fetch();
  }

  clearFilters() {
    this.filtros = { cedula: '', nombre: '', genero: '' };
    this.page = 1;
    this.fetch();
  }

  fetch() {
    this.api.listPersonas({ ...this.filtros, page: this.page, limit: this.limit })
      .subscribe((r: any) => { this.personas = r.items; this.total = r.total; });
  }

  borrar(id: number) {
    if (!confirm('¿Eliminar registro?')) return;
    this.api.deletePersona(id).subscribe(() => this.fetch());
  }
}






