import { Routes } from '@angular/router';

import { AccueilComponent } from './pages/accueil/accueil.component';      
import { PseudoComponent } from './pages/pseudo/pseudo.component';             
import { PuzzleComponent } from './pages/puzzle/puzzle.component';       
import { ResultatsComponent } from './pages/resultats/resultats.component';  

export const routes: Routes = [
  { path: '', redirectTo: '/accueil', pathMatch: 'full' },

  { path: 'accueil', component: AccueilComponent, title: 'Escape 404 - Accueil' },
  { path: 'pseudo', component: PseudoComponent, title: 'Escape 404 - Votre pseudo' },
  { path: 'puzzle', component: PuzzleComponent, title: 'Escape 404 - Énigme' },
  { path: 'resultats', component: ResultatsComponent, title: 'Escape 404 - Résultats' },

  // pour les url inconnues, renvoi a accueil
  { path: '**', redirectTo: '/accueil' }
];
