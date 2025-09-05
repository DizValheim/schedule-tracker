import { Colors } from '@/constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React from 'react';
import { TouchableOpacity, useColorScheme } from 'react-native';
import 'react-native-gesture-handler';

export default function RootLayout() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: 'Class Schedule',
          headerStyle: { backgroundColor: colors.background },
          headerTitleStyle: { color: colors.text },
          headerRight: () => (
            <TouchableOpacity onPress={() => router.push('/edit')}>
              <Ionicons
                name="settings-outline"
                size={24}
                color={colors.text}
                style={{ marginRight: 15 }}
              />
            </TouchableOpacity>
          ),
        }}
      />
      <Stack.Screen
        name="edit"
        options={{
          title: 'Edit & Settings',
          presentation: 'modal',
          headerStyle: { backgroundColor: colors.background },
          headerTitleStyle: { color: colors.text },
          headerTintColor: colors.text,
        }}
      />
    </Stack>
  );
}

