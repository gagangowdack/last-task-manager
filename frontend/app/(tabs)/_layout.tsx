import { Tabs } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        tabBarStyle: {
          backgroundColor: '#1c1c34',
          borderTopColor: '#1c1c34',
          height: 60,
        },

        tabBarActiveTintColor: '#ffe6a7',
        tabBarInactiveTintColor: '#777',
      }}
    >
      {/* DASHBOARD */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Dashboard',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name="view-dashboard"
              color={color}
              size={size}
            />
          ),
        }}
      />

      {/* MY PROJECTS */}
      <Tabs.Screen
        name="my-projects"
        options={{
          title: 'My Projects',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name="folder"
              color={color}
              size={size}
            />
          ),
        }}
      />

      {/* PROFILE */}
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name="account"
              color={color}
              size={size}
            />
          ),
        }}
      />
    </Tabs>
  );
}
