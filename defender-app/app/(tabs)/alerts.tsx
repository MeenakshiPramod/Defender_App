import React, { useEffect, useState } from 'react';
import { View, FlatList, Text, ActivityIndicator } from 'react-native';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { fetchEvents } from '@/lib/api';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function AlertsScreen() {
    const [events, setEvents] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const loadData = async () => {
        try {
            const evts = await fetchEvents();
            if (evts) setEvents(evts);
        } catch (e) {
            console.log('Error fetching events', e);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        loadData();
        const interval = setInterval(loadData, 5000);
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
        <View className="flex-1 bg-background">
            <FlatList
                data={events}
                keyExtractor={(item) => item.id?.toString() || Math.random().toString()}
                contentContainerStyle={{ padding: 16 }}
                refreshing={refreshing}
                onRefresh={onRefresh}
                ListEmptyComponent={
                    <View className="py-10 items-center justify-center">
                        <Text className="text-muted-foreground font-medium text-lg">No alerts found in system logs.</Text>
                    </View>
                }
                renderItem={({ item, index }) => (
                    <Animated.View entering={FadeInDown.delay(index * 100).duration(400)}>
                        <Card className="mb-4 p-5 overflow-hidden border-0 relative">
                            {/* Accent Glow Based on Severity */}
                            <View className={`absolute top-0 bottom-0 left-0 w-2 ${item.severity === 'high' ? 'bg-destructive' : item.severity === 'medium' ? 'bg-warning' : 'bg-info'}`} />

                            <View className="flex-row justify-between mb-3 pl-2">
                                <View className="flex-row items-center gap-3">
                                    <View className={`w-10 h-10 rounded-full items-center justify-center ${item.severity === 'high' ? 'bg-destructive/10' : item.severity === 'medium' ? 'bg-warning/10' : 'bg-info/10'}`}>
                                        <Text className="text-xl">{item.emoji}</Text>
                                    </View>
                                    <Text className="text-lg font-black text-foreground capitalize tracking-wide">{item.animal}</Text>
                                </View>
                                <Text className="text-xs text-muted-foreground font-bold bg-muted px-3 py-1.5 rounded-full overflow-hidden self-start">{item.timestamp}</Text>
                            </View>

                            <Text className="text-sm text-muted-foreground mb-4 pl-2 leading-relaxed">{item.subtext}</Text>

                            <View className="flex-row items-center justify-between pl-2">
                                <Badge variant={item.severity === 'high' ? 'destructive' : item.severity === 'medium' ? 'secondary' : 'default'} className="px-4 py-1 rounded-full bg-opacity-15">
                                    <Text className="text-[10px] uppercase font-black tracking-widest">{item.severity} Risk</Text>
                                </Badge>
                                {item.deterrent !== 'None' && (
                                    <Text className="text-xs text-info font-bold text-right flex-1 ml-2">🛡️ {item.deterrent}</Text>
                                )}
                            </View>
                        </Card>
                    </Animated.View>
                )}
            />
        </View>
    );
}
