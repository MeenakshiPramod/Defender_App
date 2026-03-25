import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

// We provide a default localhost/network fallback
// For Android emulator, 10.0.2.2 is localhost.
let API_BASE_URL = 'http://10.0.2.2:5000/api';

export const getApiBaseUrl = async () => {
    try {
        const saved = await SecureStore.getItemAsync('api_ip');
        if (saved) {
            return `http://${saved}:5000/api`;
        }
    } catch (e) {
        // skip
    }
    return API_BASE_URL;
};

export const fetchEvents = async () => {
    const baseUrl = await getApiBaseUrl();
    const res = await axios.get(`${baseUrl}/events`);
    return res.data;
};

export const fetchSummary = async () => {
    const baseUrl = await getApiBaseUrl();
    const res = await axios.get(`${baseUrl}/summary`);
    return res.data;
};

export const fetchSettings = async () => {
    const baseUrl = await getApiBaseUrl();
    const res = await axios.get(`${baseUrl}/settings`);
    return res.data;
};

export const saveSettings = async (emergencyContact: string) => {
    const baseUrl = await getApiBaseUrl();
    const res = await axios.post(`${baseUrl}/settings`, { emergency_contact: emergencyContact });
    return res.data;
};

export const detectImage = async (uri: string, name: string, type: string) => {
    const baseUrl = await getApiBaseUrl();
    const formData = new FormData();
    formData.append('file', {
        uri,
        name,
        type,
    } as any);

    const res = await axios.post(`${baseUrl}/detect`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        responseType: 'arraybuffer', // Expecting an image back
    });

    return res.data;
};

export const detectAudio = async (uri: string) => {
    const baseUrl = await getApiBaseUrl();
    const formData = new FormData();
    formData.append('file', {
        uri,
        name: 'audio_capture.m4a',
        type: 'audio/m4a',
    } as any);

    const res = await axios.post(`${baseUrl}/detect-audio`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
    });

    return res.data;
};
