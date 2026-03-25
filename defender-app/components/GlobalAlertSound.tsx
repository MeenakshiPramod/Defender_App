import React, { useEffect, useRef, useState } from 'react';
import { Vibration, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Audio } from 'expo-av';
import { fetchEvents } from '@/lib/api';
import Animated, { FadeInUp, FadeOutUp } from 'react-native-reanimated';
import { AlertOctagon, X } from 'lucide-react-native';

export function GlobalAlertSound() {
    const lastEventIdRef = useRef<number | null>(null);
    const [activeAlert, setActiveAlert] = useState<any>(null);
    const soundRef = useRef<Audio.Sound | null>(null);

    useEffect(() => {
        const checkNewEvents = async () => {
            try {
                const events = await fetchEvents();
                if (events && events.length > 0) {
                    const latestEvent = events[0];

                    if (lastEventIdRef.current === null) {
                        lastEventIdRef.current = latestEvent.id;
                    } else if (latestEvent.id !== lastEventIdRef.current) {
                        lastEventIdRef.current = latestEvent.id;

                        if (latestEvent.severity === 'high' || latestEvent.severity === 'medium') {
                            // Vibrate rapidly
                            Vibration.vibrate([0, 500, 200, 500, 200, 500, 200, 500]);

                            // Play loud buzzer sound from Google's sound library
                            try {
                                if (soundRef.current) {
                                    await soundRef.current.unloadAsync();
                                }
                                const { sound } = await Audio.Sound.createAsync(
                                    { uri: 'https://actions.google.com/sounds/v1/alarms/digital_watch_alarm_long.ogg' },
                                    { shouldPlay: true, volume: 1.0 }
                                );
                                soundRef.current = sound;
                            } catch (e) {
                                console.log("Failed to play alarm: ", e);
                            }

                            // Show visual banner notification
                            setActiveAlert(latestEvent);

                            // Auto dismiss after 10 seconds
                            setTimeout(() => {
                                setActiveAlert(null);
                            }, 10000);
                        }
                    }
                }
            } catch (err) {
                // Silent catch for background poller
            }
        };

        const intervalId = setInterval(checkNewEvents, 3000);
        return () => {
            clearInterval(intervalId);
            if (soundRef.current) {
                soundRef.current.unloadAsync();
            }
        };
    }, []);

    if (!activeAlert) return null;

    return (
        <Animated.View
            entering={FadeInUp.duration(400)}
            exiting={FadeOutUp.duration(300)}
            style={styles.bannerContainer}
        >
            <View className={`rounded-2xl p-4 shadow-2xl flex-row items-center justify-between ${activeAlert.severity === 'high' ? 'bg-destructive' : 'bg-warning'}`}>
                <View className="flex-row items-center flex-1">
                    <AlertOctagon size={28} color="white" className="mr-3" />
                    <View className="flex-1">
                        <Text className="text-white font-bold text-lg mb-1">
                            {activeAlert.emoji} {activeAlert.animal} Detected!
                        </Text>
                        <Text className="text-white/80 text-xs font-medium">
                            {activeAlert.subtext || `Triggered by Edge AI Pipeline`}
                        </Text>
                    </View>
                </View>
                <TouchableOpacity
                    onPress={() => {
                        setActiveAlert(null);
                        if (soundRef.current) soundRef.current.stopAsync();
                    }}
                    className="p-2 bg-black/20 rounded-full ml-3"
                >
                    <X size={20} color="white" />
                </TouchableOpacity>
            </View>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    bannerContainer: {
        position: 'absolute',
        top: 60,
        left: 16,
        right: 16,
        zIndex: 9999,
        elevation: 9999,
    }
});
