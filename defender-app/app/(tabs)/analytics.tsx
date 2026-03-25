import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Dimensions, ActivityIndicator } from 'react-native';
import { Card } from '@/components/ui/card';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { fetchEvents } from '@/lib/api';
import { BarChart, PieChart } from 'react-native-gifted-charts';
import { Activity, Clock, CalendarDays } from 'lucide-react-native';

const { width } = Dimensions.get('window');

// Helper to determine time of day
const getTimeOfDay = (timestampStr: string) => {
    // Expected format: "09:30 AM"
    try {
        const [time, period] = timestampStr.split(' ');
        let [hours] = time.split(':').map(Number);
        if (period.toLowerCase() === 'pm' && hours !== 12) hours += 12;
        if (period.toLowerCase() === 'am' && hours === 12) hours = 0;

        if (hours >= 5 && hours < 12) return 'Morning';
        if (hours >= 12 && hours < 17) return 'Afternoon';
        if (hours >= 17 && hours < 21) return 'Evening';
        return 'Night';
    } catch {
        return 'Unknown';
    }
};

// Helper for season (simplified mock based on southern/northern hemisphere farm logic; assuming fixed data for demo if small)
const getCurrentSeason = () => {
    const month = new Date().getMonth();
    // Default Northern Hemisphere seasons for basic logic
    if (month >= 2 && month <= 4) return 'Spring';
    if (month >= 5 && month <= 7) return 'Summer';
    if (month >= 8 && month <= 10) return 'Autumn';
    return 'Winter';
};

export default function AnalyticsScreen() {
    const [loading, setLoading] = useState(true);
    const [events, setEvents] = useState<any[]>([]);
    const [timeData, setTimeData] = useState<any[]>([]);
    const [animalPieData, setAnimalPieData] = useState<any[]>([]);

    useEffect(() => {
        const loadData = async () => {
            const data = await fetchEvents();
            if (data && data.length > 0) {
                setEvents(data);

                // Aggregate by time of day
                const timeCounts: Record<string, number> = { Morning: 0, Afternoon: 0, Evening: 0, Night: 0 };
                const animalCounts: Record<string, number> = {};

                data.forEach((ev: any) => {
                    // Time aggregation
                    const tod = getTimeOfDay(ev.timestamp);
                    if (timeCounts[tod] !== undefined) {
                        timeCounts[tod]++;
                    }

                    // Animal aggregation
                    const animal = ev.animal || 'Unknown';
                    animalCounts[animal] = (animalCounts[animal] || 0) + 1;
                });

                // Format for Gifted Charts BarChart
                const barData = [
                    { value: timeCounts['Morning'], label: 'Morn', frontColor: '#10B981' },
                    { value: timeCounts['Afternoon'], label: 'Aft', frontColor: '#F59E0B' },
                    { value: timeCounts['Evening'], label: 'Eve', frontColor: '#6366F1' },
                    { value: timeCounts['Night'], label: 'Night', frontColor: '#EF4444' }
                ];
                setTimeData(barData);

                // Format for Gifted Charts PieChart
                const colors = ['#10B981', '#6366F1', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];
                let index = 0;
                const pieData = Object.keys(animalCounts).map(key => {
                    const cInfo = {
                        value: animalCounts[key],
                        text: `${Math.round((animalCounts[key] / data.length) * 100)}%`,
                        color: colors[index % colors.length],
                        key: key
                    };
                    index++;
                    return cInfo;
                });

                // Sort largest to front
                pieData.sort((a, b) => b.value - a.value);
                setAnimalPieData(pieData);
            }
            setLoading(false);
        };

        loadData();
        const interval = setInterval(loadData, 5000);
        return () => clearInterval(interval);
    }, []);

    const currentSeason = getCurrentSeason();

    if (loading) {
        return (
            <View className="flex-1 justify-center items-center bg-background">
                <ActivityIndicator size="large" color="#10b981" />
            </View>
        );
    }

    return (
        <ScrollView className="flex-1 bg-background" contentContainerStyle={{ padding: 16, paddingBottom: 100 }}>
            <Animated.View entering={FadeInDown.duration(400)}>
                <View className="flex-row items-center mb-6 mt-4">
                    <View className="w-12 h-12 bg-primary/20 rounded-xl items-center justify-center mr-4">
                        <Activity size={24} color="#10B981" />
                    </View>
                    <View>
                        <Text className="text-2xl font-bold text-foreground">Analytics Data</Text>
                        <Text className="text-sm text-muted-foreground">Time & Season Intrusions</Text>
                    </View>
                </View>
            </Animated.View>

            {/* Quick Stats Context */}
            <View className="flex-row justify-between mb-6">
                <Animated.View entering={FadeInUp.duration(400).delay(100)} className="flex-1 bg-card border border-border rounded-xl p-4 mr-2 items-center shadow-sm">
                    <Clock size={20} color="#10B981" className="mb-2" />
                    <Text className="text-lg font-bold text-foreground">{events.length > 0 ? getTimeOfDay(events[0].timestamp) : 'N/A'}</Text>
                    <Text className="text-xs text-muted-foreground">Peak Time</Text>
                </Animated.View>

                <Animated.View entering={FadeInUp.duration(400).delay(200)} className="flex-1 bg-card border border-border rounded-xl p-4 ml-2 items-center shadow-sm">
                    <CalendarDays size={20} color="#6366F1" className="mb-2" />
                    <Text className="text-lg font-bold text-foreground">{currentSeason}</Text>
                    <Text className="text-xs text-muted-foreground">Current Season</Text>
                </Animated.View>
            </View>

            {/* Bar Chart: Frequency by Time of Day */}
            <Animated.View entering={FadeInUp.duration(500).delay(300)}>
                <Card className="p-4 mb-6 border-border bg-card items-center">
                    <Text className="text-lg font-bold text-foreground mb-4">Detections by Time of Day</Text>
                    {events.length > 0 ? (
                        <View className="items-center mr-4">
                            <BarChart
                                data={timeData}
                                barWidth={35}
                                spacing={25}
                                roundedTop
                                roundedBottom
                                xAxisThickness={0}
                                yAxisThickness={0}
                                yAxisTextStyle={{ color: '#64748B' }}
                                xAxisLabelTextStyle={{ color: '#64748B', fontWeight: 'bold' }}
                                noOfSections={3}
                                renderTooltip={(item: any) => {
                                    return (
                                        <View className="bg-popover p-2 rounded-md shadow-lg mb-2">
                                            <Text className="text-popover-foreground font-bold">{item.value} alerts</Text>
                                        </View>
                                    );
                                }}
                            />
                        </View>
                    ) : (
                        <Text className="text-muted-foreground text-center py-10">No temporal data points recorded yet.</Text>
                    )}
                </Card>
            </Animated.View>

            {/* Pie Chart: Animal Distribution */}
            <Animated.View entering={FadeInUp.duration(500).delay(400)}>
                <Card className="p-4 mb-6 shadow-md border-border bg-card items-center">
                    <Text className="text-lg font-bold text-foreground mb-5 w-full text-left">Threat Split</Text>
                    {events.length > 0 ? (
                        <>
                            <PieChart
                                data={animalPieData}
                                donut
                                showText
                                textColor="white"
                                radius={width * 0.3}
                                innerRadius={width * 0.15}
                                textSize={12}
                                textBackgroundRadius={15}
                            />
                            {/* Legend */}
                            <View className="flex-row flex-wrap justify-center mt-6 w-full">
                                {animalPieData.map((slice, idx) => (
                                    <View key={idx} className="flex-row items-center mr-4 mb-2">
                                        <View style={{ backgroundColor: slice.color }} className="w-3 h-3 rounded-full mr-2" />
                                        <Text className="text-foreground text-sm font-medium">{slice.key}</Text>
                                    </View>
                                ))}
                            </View>
                        </>
                    ) : (
                        <Text className="text-muted-foreground text-center py-10 w-full">No animals categorized yet.</Text>
                    )}
                </Card>
            </Animated.View>
        </ScrollView>
    );
}
