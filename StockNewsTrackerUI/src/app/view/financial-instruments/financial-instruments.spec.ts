import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FinancialInstruments } from './financial-instruments';

describe('FinancialInstruments', () => {
  let component: FinancialInstruments;
  let fixture: ComponentFixture<FinancialInstruments>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FinancialInstruments]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FinancialInstruments);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
