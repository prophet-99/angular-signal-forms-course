import { Injectable } from '@angular/core';

import { delay, Observable, of } from 'rxjs';

export interface MockAuthResponse {
  success: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class MockAuth {
  login(success: boolean): Observable<MockAuthResponse> {
    return of({ success }).pipe(delay(3000));
  }
}
