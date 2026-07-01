// services/mockSocket.ts
class MockSocketService {
    private listeners: Map<string, Set<Function>> = new Map();
    private interval: any = null;
    private mockUsers = [
        { id: 'user-2', },
        { id: 'user-3', },
    ];

    connect(userId: string) {
        console.log('[MockSocket] Connected as', userId);

        // Simulate sync with existing users
        setTimeout(() => {
            this.emit('sync:online-users', {
                locations: this.mockUsers.map(u => ({ userId: u.id, isOnline: true }))
            });
        }, 500);

        // Simulate location updates every 5 seconds
        this.interval = setInterval(() => {
            this.mockUsers.forEach(u => {
                this.emit('location:update', { userId: u.id });
            });
        }, 5000);

        // Simulate a user going offline/online randomly
        setInterval(() => {
            const user = this.mockUsers[Math.floor(Math.random() * this.mockUsers.length)];
            const isOnline = Math.random() > 0.3;
            this.emit(isOnline ? 'user:online' : 'user:offline', { userId: user.id });
        }, 15000);
    }

    private emit(event: string, data: any) {
        this.listeners.get(event)?.forEach(cb => cb(data));
    }

    sendLocation(location: { lat: number; lng: number }) {
        console.log('[MockSocket] Sending location:', location);
    }

    on(event: string, callback: Function) {
        if (!this.listeners.has(event)) this.listeners.set(event, new Set());
        this.listeners.get(event)!.add(callback);
        return () => this.listeners.get(event)?.delete(callback);
    }

    disconnect() {
        if (this.interval) clearInterval(this.interval);
        this.listeners.clear();
    }
}

export default new MockSocketService();