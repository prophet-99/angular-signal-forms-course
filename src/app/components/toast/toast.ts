import { NgClass } from '@angular/common';
import { Component, input } from '@angular/core';

export type ToastType = 'success' | 'error';

@Component({
  selector: 'app-toast',
  imports: [NgClass],
  templateUrl: './toast.html',
  styleUrl: './toast.css',
})
export class Toast {
  readonly message = input.required<string>();
  readonly type = input.required<ToastType>();
}
