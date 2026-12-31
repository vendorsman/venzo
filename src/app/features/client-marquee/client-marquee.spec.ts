import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ClientMarquee } from './client-marquee';

describe('ClientMarquee', () => {
  let component: ClientMarquee;
  let fixture: ComponentFixture<ClientMarquee>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClientMarquee],
    }).compileComponents();

    fixture = TestBed.createComponent(ClientMarquee);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
