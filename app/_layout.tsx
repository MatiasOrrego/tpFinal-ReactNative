import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="auto" />
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: '#000000',
          },
          headerTintColor: '#FF0000',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: 'Mis Notas Fotográficas',
          }}
        />
        <Stack.Screen
          name="create"
          options={{
            title: 'Nueva Nota',
            presentation: 'modal',
          }}
        />
        <Stack.Screen
          name="note/[id]"
          options={{
            title: 'Detalle de Nota',
          }}
        />
        <Stack.Screen
          name="edit/[id]"
          options={{
            title: 'Editar Nota',
          }}
        />
      </Stack>
    </>
  );
}
