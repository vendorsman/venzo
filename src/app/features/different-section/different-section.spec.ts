import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DifferentSection } from './different-section';

describe('DifferentSection', () => {
  let component: DifferentSection;
  let fixture: ComponentFixture<DifferentSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DifferentSection],
    }).compileComponents();

    fixture = TestBed.createComponent(DifferentSection);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
