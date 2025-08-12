import { Routes } from '@angular/router';
import { CharactersListComponent } from './componentes/characters-list/characters-list.component';
import { CharacterSearchComponent } from './componentes/character-search/character-search.component';
import { NotFoundComponent } from './componentes/not-found/not-found.component';

export const routes: Routes = [
    { path: '', component: CharactersListComponent },
    { path: 'search', component: CharacterSearchComponent },
    { path: '**', component: NotFoundComponent }
];
