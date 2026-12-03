import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the weather dashboard', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Good morning, Alex');
    expect(compiled.querySelector('#weekly-title')?.textContent).toContain('7-day forecast');
  });

  it('should convert temperatures when Celsius is selected', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const celsiusButton = fixture.nativeElement.querySelectorAll('.unit-toggle button')[1] as HTMLButtonElement;
    celsiusButton.click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect((fixture.nativeElement as HTMLElement).querySelector('.hero-temperature')?.textContent).toContain('19');
  });
});
