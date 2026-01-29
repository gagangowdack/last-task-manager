import { Stack } from 'expo-router';
import TaskProvider from '@/context/TaskContext';

export default function RootLayout(): JSX.Element {
  return (
    <TaskProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </TaskProvider>
  );
}
