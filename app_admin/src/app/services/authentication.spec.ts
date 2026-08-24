import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { Authentication } from './authentication';
import { BROWSER_STORAGE } from '../storage';
import { TripData } from './trip-data';

describe('Authentication', () => {
  let service: Authentication;
  let storage: Storage;

  const mockPayload = btoa(
    JSON.stringify({
      email: 'admin@travlr.com',
      name: 'Travlr Admin',
      exp: Math.floor(Date.now() / 1000) + 3600
    })
  );

  const mockToken = `header.${mockPayload}.signature`;

  beforeEach(() => {
    storage = {
      getItem: vi.fn(() => null),
      setItem: vi.fn(),
      removeItem: vi.fn(),
      clear: vi.fn(),
      key: vi.fn(),
      length: 0
    };

    TestBed.configureTestingModule({
      providers: [
        Authentication,
        { provide: BROWSER_STORAGE, useValue: storage },
        {
          provide: TripData,
          useValue: {
            login: () => of({ token: mockToken }),
            register: () => of({ token: mockToken })
          }
        }
      ]
    });

    service = TestBed.inject(Authentication);
  });

  it('should save a token returned by mock login data', () => {
    service.login(
      { email: 'admin@travlr.com', name: 'Travlr Admin' },
      'password'
    ).subscribe();

    expect(storage.setItem).toHaveBeenCalledWith(
      'travlr-token',
      mockToken
    );
  });

  it('should report a valid mock token as logged in', () => {
    vi.mocked(storage.getItem).mockReturnValue(mockToken);
    expect(service.isLoggedIn()).toBe(true);
  });

  it('should remove the token on logout', () => {
    service.logout();
    expect(storage.removeItem).toHaveBeenCalledWith('travlr-token');
  });
});
