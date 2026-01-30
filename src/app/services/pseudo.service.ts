import { Injectable } from '@angular/core';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class UserService {
  private _user: User = { idUser: 0, pseudo: '', resultat: ''};

  // Stocker le pseudo temporairement
  setUser(user: User) {
    this._user = user;
  }

  // Récupérer le pseudo
  getUser(): User {
    return this._user;
  }

  getResultat(): string {
    return this._user.resultat
  }

  setResultat(resultat: string): void {
    this._user.resultat = resultat;
  }
}
