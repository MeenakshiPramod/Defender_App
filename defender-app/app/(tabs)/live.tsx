import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { WebView } from 'react-native-webview';
import { getApiBaseUrl } from '@/lib/api';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function LiveStreamScreen() {
    const [streamUrl, setStreamUrl] = useState<string | null>(null);

    useEffect(() => {
        // Fetch directly from the Edge Raspberry Pi device
        setStreamUrl('http://100.122.74.118:5000/stream');
    }, []);

    if (!streamUrl) {
        return (
            <View className="flex-1 items-center justify-center bg-background">
                <ActivityIndicator size="large" color="#10B981" />
                <Text className="mt-4 text-muted-foreground font-semibold">Resolving Edge Stream...</Text>
            </View>
        );
    }

    return (
        <View className="flex-1 bg-background relative">
            <WebView
                source={{
                    html: `
          <html>
            <body style="margin:0;padding:0;background-color:#000;display:flex;justify-content:center;align-items:center;height:100vh;overflow:hidden;">
              <img id="stream" src="${streamUrl}" style="width:100%;height:100%;object-fit:contain;" />
              <script>
                // Workaround for React Native WebView dropping MJPEG multipart streams
                // If the stream image breaks or stalls, we force reload it constantly.
                const img = document.getElementById('stream');
                let interval;
                
                // If it's a true MJPEG stream this script acts as a polyfill/keep-alive
                img.onerror = function() {
                  setTimeout(() => {
                    img.src = "${streamUrl}?" + new Date().getTime();
                  }, 1000);
                };
              </script>
            </body>
          </html>
        `}}
                style={{ flex: 1, backgroundColor: '#000' }}
                scrollEnabled={false}
                allowsInlineMediaPlayback={true}
                mediaPlaybackRequiresUserAction={false}
            />
            <Animated.View entering={FadeInDown.duration(400).delay(200)} className="absolute top-4 right-4 bg-red-500/20 px-3 py-1 rounded-full border border-red-500/50 flex-row items-center">
                <View className="w-2 h-2 rounded-full bg-red-500 mr-2 animate-pulse" />
                <Text className="text-red-500 font-bold uppercase text-xs tracking-wider">Live Edge Feed</Text>
            </Animated.View>
        </View>
    );
}
