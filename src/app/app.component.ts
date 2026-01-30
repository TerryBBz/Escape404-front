import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';

@Component({
selector: 'app-root',
imports: [RouterOutlet, RouterLink, RouterLinkActive],
templateUrl: './app.component.html',
styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'escape404';
  
  constructor(public router: Router) {}

  isHidden(): boolean {
    if (this.router.url === '/accueil' || this.router.url === '/resultats') {
      return true;
    } else {
      return false;
    }
  }
}
