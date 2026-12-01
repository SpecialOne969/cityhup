import { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Colors } from '../constants/colors';
import { useAppStore } from '../store/useAppStore';
import { COMING_SOON } from '../constants/config';

function ComingSoonScreen() {
  return (
    <View style={cs.root}>
      <StatusBar style="dark" />
      <Text style={cs.logo}>CITY<Text style={{ color: Colors.gold }}>HUP</Text></Text>
      <Text style={cs.tagline}>Your Neighborhood Directory</Text>
      <View style={cs.divider} />
      <Text style={cs.heading}>Coming Soon</Text>
      <Text style={cs.sub}>We're putting the finishing touches on something great.{'\n'}Check back shortly!</Text>
    </View>
  );
}

export default function RootLayout() {
  const restoreSession = useAppStore(s => s.restoreSession);

  useEffect(() => {
    restoreSession();
  }, []);

  if (COMING_SOON) return <ComingSoonScreen />;

  return (
    <>
      <StatusBar style="light" backgroundColor={Colors.primary} />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="search" />
        <Stack.Screen name="browse/index" />
        <Stack.Screen name="browse/[category]" />
        <Stack.Screen name="listing/[id]" />
        <Stack.Screen name="register/index" />
        <Stack.Screen name="admin/login" />
        <Stack.Screen name="admin/dashboard" />
        <Stack.Screen name="admin/approve/[id]" />
        <Stack.Screen name="admin/ads" />
        <Stack.Screen name="disclaimer" />
        <Stack.Screen name="customer-register" />
        <Stack.Screen name="customer-login" />
        <Stack.Screen name="customer-dashboard" />
        <Stack.Screen name="client-login" />
        <Stack.Screen name="client-dashboard" />
      </Stack>
    </>
  );
}

const cs = StyleSheet.create({
  root: {
    flex: 1, backgroundColor: '#ffffff',
    alignItems: 'center', justifyContent: 'center', padding: 32,
  },
  logo: { fontSize: 42, fontWeight: '900', color: Colors.primary, letterSpacing: 2 },
  tagline: { fontSize: 13, color: '#888', marginTop: 4, letterSpacing: 0.5 },
  divider: { width: 48, height: 3, backgroundColor: Colors.gold, borderRadius: 2, marginVertical: 28 },
  heading: { fontSize: 32, fontWeight: '800', color: '#111', marginBottom: 14 },
  sub: { fontSize: 15, color: '#666', textAlign: 'center', lineHeight: 24 },
});
