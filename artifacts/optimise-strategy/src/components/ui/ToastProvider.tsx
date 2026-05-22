'use client';

import { Toaster } from 'sonner';

export function ToastProvider() {
  return (
    <Toaster
      richColors
      position="top-right"
      toastOptions={{
        style: {
          background: '#FFFFFF',
          border: '1px solid rgba(181, 137, 46, 0.2)',
          color: '#0B0B0B',
        },
      }}
    />
  );
}
