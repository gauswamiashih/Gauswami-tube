import { Capacitor } from '@capacitor/core';
import { App as CapApp } from '@capacitor/app';
import { SplashScreen } from '@capacitor/splash-screen';
import { StatusBar, Style } from '@capacitor/status-bar';

export async function initMobileBridge(): Promise<void> {
  if (!Capacitor.isNativePlatform()) return;

  try {
    await StatusBar.setStyle({ style: Style.Dark });
    await StatusBar.setBackgroundColor({ color: '#0A0A0C' });
  } catch {
    // Ignore on platforms that do not support StatusBar styling
  }

  try {
    await SplashScreen.hide();
  } catch {
    // Ignore if splash screen already hidden
  }

  CapApp.addListener('backButton', ({ canGoBack }) => {
    if (canGoBack || window.location.pathname !== '/') {
      window.history.back();
    } else {
      void CapApp.exitApp();
    }
  });
}
