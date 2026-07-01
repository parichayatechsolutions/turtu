// context/LocationTrackingContext.tsx
import React, { createContext, useContext, useEffect, useState } from 'react';
import * as Location from 'expo-location';
import * as TaskManager from 'expo-task-manager';
import SocketService from '../services/mockSocket';

const LOCATION_TASK = 'background-location';

// Define background task
TaskManager.defineTask(LOCATION_TASK, async ({ data, error }) => {
    if (error) return;
    const { locations } = data as any;
    if (locations?.length) {
        const { latitude, longitude } = locations[0].coords;
        SocketService.sendLocation({ lat: latitude, lng: longitude });
    }
});

interface TrackingContextValue {
    isTracking: boolean;
    onlineCount: number;
    currentLocation: Location.LocationObject | null;
    userId: string;
    otherUsers: Map<string, { userId: string; lat: number; lng: number; isOnline: boolean }>;
    startTracking: (userId: string) => Promise<void>;
    stopTracking: () => Promise<void>;
}

const LocationTrackingContext = createContext<TrackingContextValue | undefined>(undefined);

export const LocationTrackingProvider: React.FC<{ children: React.ReactNode; userId: string }> = ({ children, userId }) => {
    const [isTracking, setIsTracking] = useState(false);
    const [onlineCount, setOnlineCount] = useState(0);
    const [currentLocation, setCurrentLocation] = useState<Location.LocationObject | null>(null);
    const [otherUsers, setOtherUsers] = useState<Map<string, any>>(new Map());

    const updateOnlineCount = (users: Map<string, any>) => {
        let count = 0;
        users.forEach(u => { if (u.isOnline) count++; });
        setOnlineCount(count);
    };

    const startTracking = async (uid: string) => {
        const { status: fg } = await Location.requestForegroundPermissionsAsync();
        const { status: bg } = await Location.requestBackgroundPermissionsAsync();
        if (fg !== 'granted' || bg !== 'granted') {
            console.warn('Location permissions denied');
            return;
        }

        SocketService.connect(uid);
        SocketService.on('location:update', (data: any) => {
            if (data.userId === uid) return;
            setOtherUsers(prev => {
                const newMap = new Map(prev);
                newMap.set(data.userId, { ...data, isOnline: true });
                updateOnlineCount(newMap);
                return newMap;
            });
        });
        SocketService.on('user:online', (data: any) => {
            setOtherUsers(prev => {
                const newMap = new Map(prev);
                const user = newMap.get(data.userId);
                if (user) newMap.set(data.userId, { ...user, isOnline: true });
                updateOnlineCount(newMap);
                return newMap;
            });
        });
        SocketService.on('user:offline', (data: any) => {
            setOtherUsers(prev => {
                const newMap = new Map(prev);
                const user = newMap.get(data.userId);
                if (user) newMap.set(data.userId, { ...user, isOnline: false });
                updateOnlineCount(newMap);
                return newMap;
            });
        });
        SocketService.on('sync:online-users', (data: any) => {
            const { locations } = data;
            const newMap = new Map();
            locations.forEach((loc: any) => {
                if (loc.userId !== uid) newMap.set(loc.userId, { ...loc, isOnline: true });
            });
            setOtherUsers(newMap);
            updateOnlineCount(newMap);
        });

        await Location.startLocationUpdatesAsync(LOCATION_TASK, {
            accuracy: Location.Accuracy.Balanced,
            distanceInterval: 10,
            timeInterval: 5000,
            foregroundService: {
                notificationTitle: 'Live Tracking',
                notificationBody: 'Sharing your location',
            },
        });

        const loc = await Location.getCurrentPositionAsync({});
        setCurrentLocation(loc);
        SocketService.sendLocation({ lat: loc.coords.latitude, lng: loc.coords.longitude });

        setIsTracking(true);
    };

    const stopTracking = async () => {
        await Location.stopLocationUpdatesAsync(LOCATION_TASK);
        SocketService.disconnect();
        setIsTracking(false);
        setOtherUsers(new Map());
        setOnlineCount(0);
    };

    return (
        <LocationTrackingContext.Provider value={{
            isTracking,
            onlineCount,
            userId,
            currentLocation,
            otherUsers,
            startTracking,
            stopTracking
        }}>
            {children}
        </LocationTrackingContext.Provider>
    );
};

export const useLocationTracking = () => {
    const ctx = useContext(LocationTrackingContext);
    if (!ctx) throw new Error('useLocationTracking must be used within LocationTrackingProvider');
    return ctx;
};