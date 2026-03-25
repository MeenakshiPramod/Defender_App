import React, { useEffect, useState } from 'react';
import { ScrollView, View, Text, RefreshControl, ActivityIndicator } from 'react-native';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Shield, AlertTriangle, Zap, Server } from 'lucide-react-native';
import { fetchSummary, fetchEvents } from '@/lib/api';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';

export default function DashboardScreen() {
  const [summary, setSummary] = useState({
    total_intrusions: 0,
    animals_detected: 0,
    active_deterrents: 0,
    status: 'Offline',
  });
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = async () => {
    try {
      const sum = await fetchSummary();
      const evts = await fetchEvents();
      if (sum) setSummary(sum);
      if (evts) setEvents(evts.slice(0, 5)); // Just top 5
    } catch (e) {
      console.log('Error fetching dashboard', e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 5000); // 5 sec poll
    return () => clearInterval(interval);
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    loadData();
  };

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        <ActivityIndicator size="large" color="#10B981" />
      </View>
    );
  }

  return (
    <ScrollView
      className="flex-1 bg-background px-4"
      contentContainerStyle={{ paddingVertical: 24 }}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <Animated.View entering={FadeInDown.duration(400)} className="mb-6 flex-row items-center justify-between">
        <View>
          <Text className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">DEFENDER AI</Text>
          <Text className="text-3xl font-bold text-foreground mt-1">Status Overview</Text>
        </View>
        <Badge variant={summary.status === 'Online' ? 'default' : 'destructive'}>
          <Text className="font-bold">{summary.status}</Text>
        </Badge>
      </Animated.View>

      {/* STATS CARDS */}
      <View className="flex-row flex-wrap justify-between">
        <Animated.View entering={FadeInUp.delay(100).duration(400)} className="w-[48%] mb-4">
          <Card>
            <CardHeader className="pb-2 flex-row justify-between items-center">
              <CardTitle className="text-sm text-muted-foreground">High Intrusions</CardTitle>
              <AlertTriangle size={16} color="#ef4444" />
            </CardHeader>
            <CardContent>
              <Text className="text-3xl font-bold text-destructive">{summary.total_intrusions}</Text>
            </CardContent>
          </Card>
        </Animated.View>

        <Animated.View entering={FadeInUp.delay(200).duration(400)} className="w-[48%] mb-4">
          <Card>
            <CardHeader className="pb-2 flex-row justify-between items-center">
              <CardTitle className="text-sm text-muted-foreground">Animals Scanned</CardTitle>
              <Shield size={16} color="#10b981" />
            </CardHeader>
            <CardContent>
              <Text className="text-3xl font-bold text-foreground">{summary.animals_detected}</Text>
            </CardContent>
          </Card>
        </Animated.View>

        <Animated.View entering={FadeInUp.delay(300).duration(400)} className="w-full mb-6">
          <LinearGradient
            colors={['#10B981', '#059669']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ borderRadius: 24, padding: 2 }}
          >
            <Card className="relative overflow-hidden border-0 bg-transparent">
              <View className="absolute right-0 top-0 bottom-0 w-1/2 bg-white/10 rounded-r-2xl" />
              <CardHeader className="pb-2 flex-row justify-between items-center z-10">
                <CardTitle className="text-sm text-white/90">Active Deterrents Triggered</CardTitle>
                <View className="bg-white/20 p-2 rounded-full">
                  <Zap size={16} color="#FFF" />
                </View>
              </CardHeader>
              <CardContent className="z-10">
                <Text className="text-4xl font-black text-white">{summary.active_deterrents}</Text>
                <Text className="text-xs text-white/80 mt-1">Sirens & Ultrasonic Pulses run in the past hour.</Text>
              </CardContent>
            </Card>
          </LinearGradient>
        </Animated.View>
      </View>

      {/* RECENT EVENTS */}
      <Animated.View entering={FadeInDown.delay(400).duration(400)} className="mb-4 flex-row items-center justify-between">
        <Text className="text-xl font-bold text-foreground">Recent Activity</Text>
      </Animated.View>

      {events.length === 0 ? (
        <Animated.View entering={FadeInDown.delay(500).duration(400)}>
          <Card className="py-8 items-center justify-center border-dashed">
            <Server size={32} color="#94a3b8" className="mb-3" />
            <Text className="text-muted-foreground font-medium">No recent detection events.</Text>
          </Card>
        </Animated.View>
      ) : (
        events.map((evt, i) => (
          <Animated.View key={evt.id || i} entering={FadeInDown.delay(400 + (i * 100)).duration(400)}>
            <Card className="mb-3 flex-row items-center p-4">
              <View className={`w-12 h-12 rounded-full items-center justify-center mr-4 ${evt.severity === 'high' ? 'bg-destructive/10' : evt.severity === 'medium' ? 'bg-warning/10' : 'bg-primary/10'}`}>
                <Text className="text-2xl">{evt.emoji || '⚠️'}</Text>
              </View>
              <View className="flex-1">
                <View className="flex-row justify-between items-center">
                  <Text className="text-base font-bold text-foreground capitalize">{evt.animal}</Text>
                  <Text className="text-xs text-muted-foreground">{evt.timestamp}</Text>
                </View>
                <Text className="text-sm text-muted-foreground mt-0.5">{evt.subtext}</Text>
              </View>
            </Card>
          </Animated.View>
        ))
      )}
    </ScrollView>
  );
}
