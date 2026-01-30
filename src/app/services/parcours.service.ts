import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { Parcours } from '../models/parcours.model';
import { Puzzle } from '../models/puzzle.model';

@Injectable({
  providedIn: 'root'
})
export class ParcoursService {

  private readonly baseUrl = 'http://localhost:8080/';
  private readonly endPoint = 'parcours';

  constructor(private http: HttpClient) { }

  getAllParcours(): Observable<Parcours[]> {
    return this.http.get<Parcours[]>(this.baseUrl + this.endPoint)
      .pipe(
        catchError((error) => {
          console.error('Erreur lors de la récupération des parcours:', error);
          return throwError(() => new Error('Erreur lors du chargement des parcours'));
        })
      );
  }

  private _parcours: Parcours = { id: '', title: '', author: '', start: '' };

  // Stocker le parcours temporairement
  setParcours(parcours: Parcours) {
    this._parcours = parcours;
  }

  // Récupérer le parcours
  getParcours(): Parcours {
    return this._parcours;
  }

  getPuzzleByStart(puzzles: Puzzle[], parcours:Parcours): Puzzle {
        const puzzleName = parcours.start;
        const startPuzzle = puzzles.find(p => p.id == puzzleName);

        if (!startPuzzle) {
            throw new Error('Aucun puzzle de départ trouvé');
        }

        return startPuzzle;

    }
}