import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HomeDifference } from './home-difference';

describe('HomeDifference', () => {
  let component: HomeDifference;
  let fixture: ComponentFixture<HomeDifference>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeDifference],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeDifference);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
