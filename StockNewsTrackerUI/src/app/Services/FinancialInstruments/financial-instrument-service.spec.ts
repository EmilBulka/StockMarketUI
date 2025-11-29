import { TestBed } from '@angular/core/testing';

import { FinancialInstrumentService } from './financial-instrument-service';

describe('FinancialInstrumentService', () => {
  let service: FinancialInstrumentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FinancialInstrumentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
