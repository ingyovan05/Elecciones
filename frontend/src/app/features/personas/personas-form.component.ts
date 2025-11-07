import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-personas-form',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    MatFormFieldModule, MatInputModule, MatSelectModule, MatCheckboxModule, MatButtonModule, MatDatepickerModule, MatNativeDateModule, MatIconModule
  ],
  templateUrl: './personas-form.component.html'
})
export class PersonasFormComponent implements OnInit {
  private api = inject(ApiService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private location = inject(Location);

  id?: number;
  dto: any = { autorizaTratamiento: false };
  departamentos: any[] = [];
  municipios: any[] = [];
  corrientes: any[] = [];

  ngOnInit(): void {
    this.api.departamentos().subscribe((r: any) => this.departamentos = r);
    this.api.corrientes().subscribe((r: any) => this.corrientes = r);
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.id = Number(id);
      this.api.getPersona(this.id).subscribe((r: any) => {
        const p = r.data;
        this.dto = {
          cedula: p.cedula,
          primerNombre: p.primerNombre,
          segundoNombre: p.segundoNombre,
          primerApellido: p.primerApellido,
          segundoApellido: p.segundoApellido,
          genero: p.genero,
          fechaNacimiento: p.fechaNacimiento,
          autorizaTratamiento: p.autorizaTratamiento,
          piensaVotar: p.piensaVotar,
          celular: p.celular,
          departamentoId: p.departamento?.id,
          municipioId: p.municipio?.id,
          corrientePoliticaId: p.corrientePolitica?.id,
        };
        this.onDeptoChange();
      });
    }
  }

  onDeptoChange() {
    if (!this.dto.departamentoId) { this.municipios = []; return; }
    this.api.municipios(this.dto.departamentoId).subscribe((r: any) => this.municipios = r);
  }

  volver() {
    try {
      if (window.history.length > 1) {
        this.location.back();
      } else {
        this.router.navigate(['/personas']);
      }
    } catch {
      this.router.navigate(['/personas']);
    }
  }

  submit() {
    // Upsert por cédula
    const action = this.id ? this.api.updatePersona(this.id, this.dto) : this.api.upsertPersona(this.dto);
    action.subscribe({
      next: () => {
        alert(this.id ? 'Registro actualizado' : 'Registro creado');
        this.router.navigate(['/personas']);
      },
      error: (err) => {
        if (!this.id && err?.status === 409 && (err.error?.code === 'ALREADY_EXISTS' || err.error?.message)) {
          const personaId = err.error?.id;
          const msg = 'Esta cédula ya está registrada. ¿Desea editar el registro?';
          if (personaId && confirm(msg)) {
            this.router.navigate(['/personas', personaId]);
          }
          return;
        }
        console.error(err);
        alert('Ocurrió un error al guardar.');
      }
    });
  }
}
