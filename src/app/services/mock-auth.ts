import { Injectable } from '@angular/core';

import { delay, Observable, of } from 'rxjs';

export interface MockAuthResponse {
  success: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class MockAuth {
  login(params: {
    success: boolean;
    username?: string | null;
    password?: string | null;
  }): Observable<MockAuthResponse> {
    return of({ success: params.success }).pipe(delay(3000));
  }
}
