import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppdevServices } from './appdev-services';

describe('AppdevServices', () => {
  let component: AppdevServices;
  let fixture: ComponentFixture<AppdevServices>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppdevServices],
    }).compileComponents();

    fixture = TestBed.createComponent(AppdevServices);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
