import { TestBed } from '@angular/core/testing';

import { IdentityApiService } from './auth.service';

describe('IdentityApiService', () => {
  let service: IdentityApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(IdentityApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
