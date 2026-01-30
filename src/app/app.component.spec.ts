import { TestBed, ComponentFixture } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';

describe('AppComponent', () => {
  let component: AppComponent;
  let fixture: ComponentFixture<AppComponent>;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        AppComponent,
        RouterTestingModule.withRoutes([])
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
  });

  // le composant doit être crée
  it('devrait être créé', () => {
    expect(component).toBeTruthy();
  });

  // le composant doit avoir le bon titre
  it('devrait avoir le bon titre', () => {
    expect(component.title).toBe('escape404');
  });

  describe('isHidden', () => {

    // le bouton accueil doit être caché sur la page accueil
    it('devrait retourner true si la route est /accueil', () => {
      spyOnProperty(router, 'url', 'get').and.returnValue('/accueil');
      expect(component.isHidden()).toBeTrue();
    });

    // le bouton accueil doit être caché sur la page résulats
    it('devrait retourner true si la route est /resultats', () => {
      spyOnProperty(router, 'url', 'get').and.returnValue('/resultats');
      expect(component.isHidden()).toBeTrue();
    });

    // le bouton accueil doit être visible sur toutes les autres pages
    it('devrait retourner false pour une autre route', () => {
      spyOnProperty(router, 'url', 'get').and.returnValue('/puzzle');
      expect(component.isHidden()).toBeFalse();
    });
  });
});
