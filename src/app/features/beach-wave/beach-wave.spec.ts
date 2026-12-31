import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BeachWave } from './beach-wave';

describe('BeachWave', () => {
  let component: BeachWave;
  let fixture: ComponentFixture<BeachWave>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BeachWave],
    }).compileComponents();

    fixture = TestBed.createComponent(BeachWave);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
