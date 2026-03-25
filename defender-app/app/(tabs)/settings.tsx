import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, ScrollView, Alert } from 'react-native';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { fetchSettings, saveSettings } from '@/lib/api';
import * as SecureStore from 'expo-secure-store';

export default function SettingsScreen() {
    const [ip, setIp] = useState('10.0.2.2');
    const [contact, setContact] = useState('');
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const loadConf = async () => {
            try {
                const savedIp = await SecureStore.getItemAsync('api_ip');
                if (savedIp) setIp(savedIp);
                const stgs = await fetchSettings();
                if (stgs && stgs.emergency_contact) {
                    setContact(stgs.emergency_contact);
                }
            } catch (e) { }
        };
        loadConf();
    }, []);

    const onSave = async () => {
        setSaving(true);
        try {
            await SecureStore.setItemAsync('api_ip', ip);
            await saveSettings(contact);
            Alert.alert('Saved', 'Configuration settings updated successfully.');
        } catch (e) {
            Alert.alert('Error', 'Failed to save settings to the backend. Is the IP correct?');
        } finally {
            setSaving(false);
        }
    };

    return (
        <ScrollView className="flex-1 bg-background px-4 py-6">
            <Text className="text-3xl font-bold text-foreground mb-6">Configuration</Text>

            <Card className="mb-6 overflow-hidden">
                <CardContent className="pt-6">
                    <Text className="text-lg font-bold text-foreground mb-2">Edge IP Targeting</Text>
                    <Text className="text-sm text-muted-foreground mb-6 leading-relaxed">Host machine IP running the Flask backend (Port 5000).</Text>

                    <TextInput
                        value={ip}
                        onChangeText={setIp}
                        className="w-full bg-muted/80 text-foreground border border-border/50 rounded-2xl px-5 py-4 mb-2 font-bold font-mono text-lg"
                        placeholder="e.g. 192.168.1.100"
                        keyboardType="numeric"
                    />
                </CardContent>
            </Card>

            <Card className="mb-8 border-warning/50 border-2 overflow-hidden">
                <CardContent className="pt-6">
                    <View className="flex-row items-center mb-2">
                        <Text className="text-lg font-bold text-foreground mr-2">Emergency Contact</Text>
                        <View className="bg-warning/20 px-2 py-0.5 rounded-full">
                            <Text className="text-[10px] uppercase font-black tracking-widest text-warning">SMS Enabled</Text>
                        </View>
                    </View>
                    <Text className="text-sm text-muted-foreground mb-6 leading-relaxed">Assigned phone number to receive critical text alerts for High Severity intrusions via Textbelt.</Text>

                    <TextInput
                        value={contact}
                        onChangeText={setContact}
                        className="w-full bg-background/50 text-foreground border border-warning/30 rounded-2xl px-5 py-4 mb-2 font-bold text-lg"
                        placeholder="+1 555 0199"
                        keyboardType="phone-pad"
                    />
                </CardContent>
            </Card>

            <Button onPress={onSave} disabled={saving} size="lg" className="w-full h-16 rounded-full">
                <Text className="font-black tracking-widest uppercase text-white">{saving ? 'Saving...' : 'Save Configuration'}</Text>
            </Button>
        </ScrollView>
    );
}
