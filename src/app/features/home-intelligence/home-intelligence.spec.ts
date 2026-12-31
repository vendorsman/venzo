import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HomeIntelligence } from './home-intelligence';

describe('HomeIntelligence', () => {
  let component: HomeIntelligence;
  let fixture: ComponentFixture<HomeIntelligence>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeIntelligence],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeIntelligence);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
