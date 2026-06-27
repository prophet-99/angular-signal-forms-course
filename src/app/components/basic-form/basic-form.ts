import { Component, inject, signal } from '@angular/core';
import { NgClass } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize } from 'rxjs';

import { Toast, ToastType } from '@/components/toast/toast';
import { MockAuth } from '@/services/mock-auth';

interface ToastConfig {
  message: string;
  type: ToastType;
}

@Component({
  selector: 'app-basic-form',
  imports: [NgClass, ReactiveFormsModule, Toast],
  templateUrl: './basic-form.html',
})
export class BasicForm {
  private readonly formBuilder = inject(FormBuilder);
  private readonly mockAuth = inject(MockAuth);

  protected isLoading = signal(false);
  protected toastConfig = signal<ToastConfig | null>(null);
  protected readonly authForm = this.formBuilder.group({
    // FormGroup
    username: ['', [Validators.required, Validators.minLength(4)]], // FormControl
    password: ['', [Validators.required]],
  });

  protected onSubmitData(): void {
    if (this.authForm.invalid || this.isLoading()) {
      this.authForm.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);
    this.toastConfig.set(null);

    const { username, password } = this.authForm.value;
    this.mockAuth
      .login({ success: true, username, password })
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe((response) => {
        this.toastConfig.set({
          type: response.success ? 'success' : 'error',
          message: response.success
            ? 'Ingreso realizado correctamente.'
            : 'No se pudo realizar el ingreso.',
        });
      });
  }
}
