import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';

import { BROWSER_STORAGE } from '../storage';

export const jwtInterceptor: HttpInterceptorFn = (request, next) => {
  const storage = inject(BROWSER_STORAGE);
  const token = storage.getItem('travlr-token');
  const isAuthRequest =
    request.url.endsWith('/login') ||
    request.url.endsWith('/register');

  if (token && !isAuthRequest) {
    request = request.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next(request);
};
