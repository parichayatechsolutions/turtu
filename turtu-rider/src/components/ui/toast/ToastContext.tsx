import React, { createContext, useContext, useState, useCallback, useRef } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Toast } from '@/components/ui/toast/Toast';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export type ToastOptions = {
  backgroundColor?: string;
  textColor?: string;
  iconColor?: string;
};

type ToastMessage = {
  id: string;
  message: string;
  type: ToastType;
  options?: ToastOptions;
};

type ToastContextType = {
  show: (message: string, type?: ToastType, options?: ToastOptions) => void;
};

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const idCounter = useRef(0);

  const show = useCallback((message: string, type: ToastType = 'info', options?: ToastOptions) => {
    const id = `toast-${Date.now()}-${idCounter.current++}`;
    setToasts([{ id, message, type, options }]);

    // Auto dismiss after 3 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ show }}>
      {children}
      {toasts.length > 0 && (
        <SafeAreaView pointerEvents="box-none" style={styles.toastContainer}>
          <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} pointerEvents="box-none" style={{ flex: 1, justifyContent: 'flex-end' }}>
            <View pointerEvents="box-none" style={styles.toastList}>
              {toasts.map((toast) => (
                <Toast
                  key={toast.id}
                  message={toast.message}
                  type={toast.type}
                  options={toast.options}
                  onDismiss={() => removeToast(toast.id)}
                />
              ))}
            </View>
          </KeyboardAvoidingView>
        </SafeAreaView>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}

const styles = StyleSheet.create({
  toastContainer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 9999,
    justifyContent: 'flex-end',
    paddingBottom: 110, // Padding from bottom to avoid cart bar
  },
  toastList: {
    paddingHorizontal: 20,
    gap: 10,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
});
