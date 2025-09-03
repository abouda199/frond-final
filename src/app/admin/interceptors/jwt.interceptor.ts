// src/app/interceptors/jwt.interceptor.ts
import { HttpInterceptorFn } from '@angular/common/http';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  // ⚡ Token forcé pour le test
  const testToken = 'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJhZGlpQGdtYWlsLmNvbSIsInJvbGUiOiJST0xFX0FETUlOIiwiaWF0IjoxNzU0NDY5MjEzLCJleHAiOjE3NTQ1NTU2MTN9.jBlmxRMQaVw7XQt5LudE6krF5o6tg2ekUDLlndAIwM0'; // ton vrai token JWT ici

  const clonedReq = req.clone({
    headers: req.headers.set('Authorization', `Bearer ${testToken}`),
  });

  return next(clonedReq);
};
