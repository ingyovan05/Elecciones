import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'generoLabel',
  standalone: true,
})
export class GeneroLabelPipe implements PipeTransform {
  transform(value: string | null | undefined): string {
    const v = (value || '').toString().trim().toUpperCase();
    switch (v) {
      case 'M': return 'Masculino';
      case 'F': return 'Femenino';
      case 'O': return 'Otro';
      default: return value as any;
    }
  }
}
