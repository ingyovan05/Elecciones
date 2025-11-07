import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';

const API_BASE = (globalThis as any).API_BASE_URL || 'http://localhost:3000';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);

  listPersonas(params: any) {
    let p = new HttpParams();
    Object.keys(params || {}).forEach(k => {
      if (params[k] !== undefined && params[k] !== null && params[k] !== '') {
        p = p.set(k, params[k]);
      }
    });
    return this.http.get(`${API_BASE}/personas`, { params: p });
  }

  getPersona(id: number) {
    return this.http.get(`${API_BASE}/personas/${id}`);
  }

  upsertPersona(payload: any) {
    return this.http.post(`${API_BASE}/personas`, payload);
  }

  updatePersona(id: number, payload: any) {
    return this.http.put(`${API_BASE}/personas/${id}`, payload);
  }

  deletePersona(id: number) {
    return this.http.delete(`${API_BASE}/personas/${id}`);
  }

  departamentos() { return this.http.get(`${API_BASE}/departamentos`); }
  municipios(departamento_id?: number) {
    const params = departamento_id ? { params: { departamento_id } as any } : {};
    return this.http.get(`${API_BASE}/municipios`, params);
  }
  corrientes() { return this.http.get(`${API_BASE}/corrientes`); }

  resumenDepartamentos() { return this.http.get(`${API_BASE}/resumen/departamentos`); }
  resumenMunicipios() { return this.http.get(`${API_BASE}/resumen/municipios`); }
  resumenCorrientes() { return this.http.get(`${API_BASE}/resumen/corrientes`); }
  resumenGeneros() { return this.http.get(`${API_BASE}/resumen/generos`); }
}

