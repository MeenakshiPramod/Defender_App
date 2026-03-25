import { Tabs } from 'expo-router';
import { Home, Map, AlertTriangle, Camera, Settings, Video, BarChart3 } from 'lucide-react-native';
import { useColorScheme } from 'react-native';
import { GlobalAlertSound } from '@/components/GlobalAlertSound';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const themeColors = {
    background: colorScheme === 'dark' ? '#11151A' : '#F7F9FC',
    card: colorScheme === 'dark' ? '#171E26' : '#FFFFFF',
    text: colorScheme === 'dark' ? '#F1F5F9' : '#1E293B',
    primary: '#1F945B',
    inactive: '#64748B',
    border: colorScheme === 'dark' ? '#2E3A46' : '#E2E8F0',
  };

  return (
    <>
      <GlobalAlertSound />
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: '#FFFFFF',
          tabBarInactiveTintColor: 'rgba(255, 255, 255, 0.6)',
          tabBarShowLabel: true,
          tabBarStyle: {
            position: 'absolute',
            bottom: 24,
            left: 24,
            right: 24,
            backgroundColor: themeColors.primary,
            borderRadius: 32,
            borderTopWidth: 0,
            elevation: 15,
            shadowColor: '#1F945B',
            shadowOffset: { width: 0, height: 10 },
            shadowOpacity: 0.25,
            shadowRadius: 20,
            height: 72,
            paddingBottom: 8,
            paddingTop: 8,
          },
          headerStyle: {
            backgroundColor: themeColors.primary,
            elevation: 0,
            shadowOpacity: 0,
            borderBottomWidth: 0,
          },
          headerTintColor: '#FFFFFF',
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Overview',
            tabBarIcon: ({ color }) => <Home size={24} color={color} />,
          }}
        />
        <Tabs.Screen
          name="analytics"
          options={{
            title: 'Analytics',
            tabBarIcon: ({ color }) => <BarChart3 size={24} color={color} />,
          }}
        />
        <Tabs.Screen
          name="alerts"
          options={{
            title: 'Timeline',
            tabBarIcon: ({ color }) => <AlertTriangle size={24} color={color} />,
          }}
        />
        <Tabs.Screen
          name="live"
          options={{
            title: 'Live',
            tabBarIcon: ({ color }) => <Video size={24} color={color} />,
          }}
        />
        <Tabs.Screen
          name="detect"
          options={{
            title: 'Sensors',
            tabBarIcon: ({ color }) => <Camera size={24} color={color} />,
          }}
        />
        <Tabs.Screen
          name="settings"
          options={{
            title: 'Config',
            tabBarIcon: ({ color }) => <Settings size={24} color={color} />,
          }}
        />
      </Tabs>
    </>
  );
}
