import { GeneroLabelPipe } from '../../shared/genero-label.pipe';
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, GeneroLabelPipe],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {
  private api = inject(ApiService);
  deps: any[] = [];
  munis: any[] = [];
  corrs: any[] = [];
  gens: any[] = [];

  ngOnInit(): void {
    this.api.resumenDepartamentos().subscribe((r: any) => this.deps = r);
    this.api.resumenMunicipios().subscribe((r: any) => this.munis = r);
    this.api.resumenCorrientes().subscribe((r: any) => this.corrs = r);
    this.api.resumenGeneros().subscribe((r: any) => this.gens = r);
  }
}


