import { DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';

import { ShopProvider } from '@/components/shop-store';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  return (
    <ShopProvider>
      <ThemeProvider value={DefaultTheme}>
        <Stack
          screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#F7F6F1' } }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="product/[id]" options={{ animation: 'slide_from_right' }} />
          <Stack.Screen name="checkout" options={{ animation: 'slide_from_bottom' }} />
          <Stack.Screen name="order-confirmation" options={{ animation: 'fade' }} />
        </Stack>
      </ThemeProvider>
    </ShopProvider>
  );
}
