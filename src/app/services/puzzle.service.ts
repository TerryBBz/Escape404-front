import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, throwError } from 'rxjs';
import { Puzzle } from '../models/puzzle.model';

@Injectable({
  providedIn: 'root'
})
export class PuzzleService {

    private readonly baseUrl = 'http://localhost:8080/';
    private readonly endPoint = 'puzzles';

    constructor(private http: HttpClient) { }

    getAllpuzzlesByParcoursId(idParcours: String): Observable<Puzzle[]> {
        return this.http.get<Puzzle[]>(`${this.baseUrl}${this.endPoint}/parcours/${idParcours}`)
        .pipe(
            map(puzzles => puzzles.map(p => ({
                ...p,
                route: new Map(Object.entries(p.route)) // <-- conversion en Map
            }))),
            catchError((error) => {
                console.error('Erreur lors de la récupération des puzzles:', error);
                return throwError(() => new Error('Erreur lors du chargement des puzzles'));
            })
        );
    }

    private _puzzle: Puzzle = { id: '', type: '', image: '', prompt: '', idParcours: '', route: new Map<string, string>(), choices: []};

    // Stocker l'puzzle temporairement
    setPuzzle(puzzle: Puzzle) {
        this._puzzle = puzzle;
    }

    // Récupérer l'puzzle
    getPuzzle(): Puzzle {
        return this._puzzle;
    }

    getPuzzleByAnswer(puzzles: Puzzle[], reponse: string, currentPuzzle:Puzzle): Puzzle {
        const nextPuzzleId = this.getValueByKey(reponse, currentPuzzle);
        console.log("nextPuzzleId : " + nextPuzzleId)
        if (!nextPuzzleId) {
            throw new Error('Aucune route définie pour cette réponse');
        }

        // 2️⃣ retrouver le puzzle correspondant
        const nextPuzzle = puzzles.find(p => p.id === nextPuzzleId);

        if (!nextPuzzle) {
            throw new Error('Puzzle suivant introuvable');
        }

        return nextPuzzle;
    }

    getValueByKey(reponse: string, currentPuzzle:Puzzle): string {
        const nextPuzzleId = currentPuzzle.route.get(reponse) ?? currentPuzzle.route.get('*');
        if(!nextPuzzleId) {
            throw new Error('Pas de key trouvée');
        }
        return nextPuzzleId;
    }
}