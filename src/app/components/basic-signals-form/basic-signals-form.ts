import { Component, signal, inject } from '@angular/core';
import { form, FormField, minLength, required, submit } from '@angular/forms/signals';
import { NgClass } from '@angular/common';

import { Toast } from '@/components/toast/toast';
import { MockAuth } from '@/services/mock-auth';
import { firstValueFrom } from 'rxjs';
import type { ToastConfig } from '@/components/toast/toast.type';

@Component({
  selector: 'app-basic-signals-form',
  imports: [Toast, FormField, NgClass],
  templateUrl: './basic-signals-form.html',
})
export class BasicSignalsForm {
  private mockAuthService = inject(MockAuth);

  private authModel = signal({
    username: '',
    password: '',
  });
  protected readonly authForm = form(this.authModel, (rootPath) => {
    required(rootPath.username, {
      message: 'El usuario es requerido.',
    });
    minLength(rootPath.username, 4, {
      message: 'El usuario debe tener al menos 4 caracteres.',
    });

    required(rootPath.password, {
      message: 'La contraseña es requerida.',
    });
  });
  protected toastConfig = signal<ToastConfig | null>(null);

  protected onSubmitData(evt: SubmitEvent) {
    evt.preventDefault();

    if (this.authForm().invalid()) return;

    this.toastConfig.set(null);
    submit(this.authForm, async (form) => {
      const { password, username } = form().value();
      const { success } = await firstValueFrom(
        this.mockAuthService.login({ success: false, username, password }),
      );

      let toastData: ToastConfig = { type: 'success', message: 'Ingreso realizado correctamente.' };
      if (!success) {
        toastData = { type: 'error', message: 'No se pudo realizar el ingreso.' };
      }

      this.toastConfig.set(toastData);
    });
  }
}
