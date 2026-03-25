import React, { useState } from 'react';
import { View, Text, ScrollView, Image, Alert, ActivityIndicator } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Audio } from 'expo-av';
import * as ImagePicker from 'expo-image-picker';
import { Button } from '@/components/ui/button';
import { detectImage, detectAudio } from '@/lib/api';
import { Camera, Image as ImageIcon, Mic } from 'lucide-react-native';
import Animated, { FadeInUp, FadeInDown } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';

export default function DetectScreen() {
    const [camPermission, requestCam] = useCameraPermissions();
    const [audioPermission, requestAudio] = Audio.usePermissions();

    const [cameraActive, setCameraActive] = useState(false);
    const [recording, setRecording] = useState<Audio.Recording | null>(null);
    const [resultImg, setResultImg] = useState<string | null>(null);
    const [audioResult, setAudioResult] = useState<any | null>(null);
    const [loading, setLoading] = useState(false);

    const takePhotoAndUpload = async () => {
        // We launch image picker since building a full camera UI inside a tab is complex.
        const result = await ImagePicker.launchCameraAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            quality: 0.8,
        });

        if (!result.canceled) {
            await uploadImage(result.assets[0].uri);
        }
    };

    const pickImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            quality: 0.8,
        });

        if (!result.canceled) {
            await uploadImage(result.assets[0].uri);
        }
    };

    const uploadImage = async (uri: string) => {
        setLoading(true);
        setAudioResult(null);
        try {
            const arrayBuffer = await detectImage(uri, 'upload.jpg', 'image/jpeg');

            // Convert buffer to base64
            let binary = '';
            const bytes = new Uint8Array(arrayBuffer);
            for (let i = 0; i < bytes.byteLength; i++) {
                binary += String.fromCharCode(bytes[i]);
            }
            const base64 = typeof window !== 'undefined' ? window.btoa(binary) : btoa(binary);
            setResultImg(`data:image/jpeg;base64,${base64}`);
        } catch (e) {
            Alert.alert('Error', 'Vision AI inference failed.');
        } finally {
            setLoading(false);
        }
    };

    const startRecord = async () => {
        try {
            if (!audioPermission?.granted) await requestAudio();
            await Audio.setAudioModeAsync({ allowsRecordingIOS: true, playsInSilentModeIOS: true });
            const { recording } = await Audio.Recording.createAsync(Audio.RecordingOptionsPresets.HIGH_QUALITY);
            setRecording(recording);
        } catch (err) {
            Alert.alert('Failed to start recording');
        }
    };

    const stopRecordAndUpload = async () => {
        if (!recording) return;
        setLoading(true);
        setResultImg(null);

        try {
            await recording.stopAndUnloadAsync();
            const uri = recording.getURI();
            setRecording(null);
            if (uri) {
                const res = await detectAudio(uri);
                setAudioResult(res);
            }
        } catch (e) {
            Alert.alert('Error', 'Audio pipeline failed or backend busy.');
        } finally {
            setLoading(false);
        }
    };

    if (!camPermission) return <View />;

    return (
        <ScrollView className="flex-1 bg-background px-4 py-6">
            <Text className="text-3xl font-bold text-foreground mb-4">Edge AI Sensors</Text>
            <Text className="text-sm text-muted-foreground mb-8">
                Run local mobile inference jobs against the backend API pipelines (Vision & Audio).
            </Text>

            <Animated.View entering={FadeInDown.duration(400).delay(100)} className="flex-row gap-4 mb-10">
                <Button variant="outline" className="flex-1 h-36 flex-col items-center justify-center border-2 border-primary/20 bg-primary/5 rounded-3xl" onPress={takePhotoAndUpload}>
                    <View className="bg-primary/20 p-4 rounded-full mb-3">
                        <Camera size={32} color="#10B981" />
                    </View>
                    <Text className="font-bold text-foreground">Take Photo</Text>
                </Button>
                <Button variant="outline" className="flex-1 h-36 flex-col items-center justify-center border-2 border-primary/20 bg-primary/5 rounded-3xl" onPress={pickImage}>
                    <View className="bg-primary/20 p-4 rounded-full mb-3">
                        <ImageIcon size={32} color="#10B981" />
                    </View>
                    <Text className="font-bold text-foreground">Upload File</Text>
                </Button>
            </Animated.View>

            <View className="flex-row items-center mb-10">
                <View className="flex-1 h-px bg-border max-w-[50px]" />
                <Text className="mx-4 text-muted-foreground uppercase font-black text-[10px] tracking-widest text-center">Audio Acoustic Pipeline</Text>
                <View className="flex-1 h-px bg-border max-w-[50px]" />
            </View>

            <Animated.View entering={FadeInDown.duration(400).delay(200)}>
                <Button
                    onPress={recording ? stopRecordAndUpload : startRecord}
                    variant={recording ? "destructive" : "default"}
                    size="lg"
                    className="mb-8 w-full h-16 rounded-full"
                >
                    <Mic size={24} color={recording ? "#FFF" : "#FFF"} className="mr-3" />
                    <Text className="font-black tracking-wide text-lg text-white">{recording ? 'Recording... Tap to Analyze' : 'Record Audio Sample'}</Text>
                </Button>
            </Animated.View>

            {/* RESULTS BOX */}
            {loading && (
                <Animated.View entering={FadeInUp.duration(400)} className="py-12 items-center justify-center bg-card rounded-3xl border border-border/50">
                    <ActivityIndicator size="large" color="#10B981" />
                    <Text className="mt-5 text-sm font-bold text-muted-foreground animate-pulse tracking-wide uppercase">Running Neural Inference...</Text>
                </Animated.View>
            )}

            {resultImg && !loading && (
                <Animated.View entering={FadeInUp.duration(400)} className="bg-card rounded-3xl border border-border/50 overflow-hidden mb-8">
                    <LinearGradient
                        colors={['#10B981', '#059669']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        className="px-4 py-3 pb-4"
                    >
                        <Text className="text-sm font-black text-white uppercase tracking-wider">YOLOv8 Output Preview</Text>
                    </LinearGradient>
                    <View className="p-2 bg-card">
                        <Image source={{ uri: resultImg }} style={{ width: '100%', height: 350, borderRadius: 16 }} resizeMode="cover" />
                    </View>
                </Animated.View>
            )}

            {audioResult && !loading && (
                <Animated.View entering={FadeInUp.duration(400)} className="bg-card rounded-2xl border border-border p-5 mb-8">
                    <Text className="text-sm font-bold text-foreground mb-4">Spectrogram Confidence</Text>
                    {audioResult.identified_animal ? (
                        <View>
                            <Text className="text-3xl text-center mb-2">🦌</Text>
                            <Text className="text-2xl font-bold text-center text-primary">{audioResult.identified_animal}</Text>
                            <Text className="text-center text-muted-foreground mt-2 font-mono">{(audioResult.confidence * 100).toFixed(1)}% Match</Text>
                        </View>
                    ) : (
                        <Text className="text-center text-muted-foreground">No significant wildlife detected in audio sample.</Text>
                    )}
                </Animated.View>
            )}
        </ScrollView>
    );
}
