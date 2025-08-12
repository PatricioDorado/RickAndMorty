import { Component, OnInit } from '@angular/core';
import { CharacterService } from '../../servicios/character.service';
import { Character } from '../../modelos/character.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-characters-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './characters-list.component.html',
  styleUrl: './characters-list.component.css'
})
export class CharactersListComponent implements OnInit {

  characters: Character[] = [];
  loading = true;
  errorMessage = '';

  constructor(private characterService: CharacterService) {}

  ngOnInit(): void {
    this.characterService.getAllCharacters().subscribe({
      next: data => {
        this.characters = data.results;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Error al cargar personajes';
        this.loading = false;
      }
    });
  }
}
