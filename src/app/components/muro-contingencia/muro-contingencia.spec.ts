import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MuroContingencia } from './muro-contingencia';

describe('MuroContingencia', () => {
  let component: MuroContingencia;
  let fixture: ComponentFixture<MuroContingencia>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MuroContingencia],
    }).compileComponents();

    fixture = TestBed.createComponent(MuroContingencia);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
