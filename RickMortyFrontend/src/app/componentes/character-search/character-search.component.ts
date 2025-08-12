import { Component } from '@angular/core';
import { CharacterService } from '../../servicios/character.service';
import { Character } from '../../modelos/character.model';
import jsPDF from 'jspdf';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-character-search',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './character-search.component.html',
  styleUrl: './character-search.component.css'
})
export class CharacterSearchComponent {

  query = '';
  character?: Character;
  errorMessage = '';

  constructor(private characterService: CharacterService) {}

  search() {
  if (!this.query) return;

  if (!isNaN(Number(this.query))) {
    this.characterService.getCharacterById(Number(this.query)).subscribe({
      next: data => {
        this.character = data;
        this.errorMessage = '';
      },
      error: () => {
        this.errorMessage = 'No se encontró personaje';
        this.character = undefined;
      }
    });
  } 

  else {
    this.characterService.searchCharacterByName(this.query).subscribe({
      next: data => {
        if (data.results.length > 0) {
          this.character = data.results[0];
          this.errorMessage = '';
        } else {
          this.errorMessage = 'No se encontró personaje';
          this.character = undefined;
        }
      },
      error: () => {
        this.errorMessage = 'No se encontró personaje';
        this.character = undefined;
      }
    });
  }
}

  downloadPDF() {
  if (!this.character) return;

  const doc = new jsPDF();

  // Título
  doc.setFontSize(16);
  doc.text(`Personaje: ${this.character.name}`, 10, 10);
  doc.setFontSize(12);
  doc.text(`ID: ${this.character.id}`, 10, 20);
  doc.text(`Especie: ${this.character.species}`, 10, 30);
  doc.text(`Estado: ${this.character.status}`, 10, 40);
  doc.text(`Género: ${this.character.gender}`, 10, 50);
  doc.text(`Origen: ${this.character.origin.name}`, 10, 60);
  doc.text(`Ubicación: ${this.character.location.name}`, 10, 70);
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.src = this.character.image;
  img.onload = () => {
    doc.addImage(img, 'JPEG', 140, 10, 50, 50);
    doc.save(`${this.character?.name}.pdf`);
  };
}
}
