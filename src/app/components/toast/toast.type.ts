export type ToastType = 'success' | 'error';

export interface ToastConfig {
  message: string;
  type: ToastType;
}
