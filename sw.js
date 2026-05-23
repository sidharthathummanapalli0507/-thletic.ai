// Service Worker for Offline Functionality
const CACHE_NAME = 'athlete-app-v1.0.0';
const STATIC_CACHE_NAME = 'athlete-app-static-v1.0.0';
const DYNAMIC_CACHE_NAME = 'athlete-app-dynamic-v1.0.0';

// Files to cache for offline use
const STATIC_FILES = [
    '/',
    '/index.html',
    '/styles.css',
    '/app.js',
    '/ai-assistant.js',
    '/face-recognition.js',
    '/manifest.json',
    // Add icon files when available
    '/icons/icon-192x192.png',
    '/icons/icon-512x512.png'
];

// Install event - cache static files
self.addEventListener('install', event => {
    console.log('Service Worker installing...');
    
    event.waitUntil(
        caches.open(STATIC_CACHE_NAME)
            .then(cache => {
                console.log('Caching static files...');
                return cache.addAll(STATIC_FILES);
            })
            .then(() => {
                console.log('Static files cached successfully');
                return self.skipWaiting();
            })
            .catch(error => {
                console.error('Error caching static files:', error);
            })
    );
});

// Activate event - clean up old caches
self.addEventListener('activate', event => {
    console.log('Service Worker activating...');
    
    event.waitUntil(
        caches.keys()
            .then(cacheNames => {
                return Promise.all(
                    cacheNames.map(cacheName => {
                        if (cacheName !== STATIC_CACHE_NAME && 
                            cacheName !== DYNAMIC_CACHE_NAME) {
                            console.log('Deleting old cache:', cacheName);
                            return caches.delete(cacheName);
                        }
                    })
                );
            })
            .then(() => {
                console.log('Service Worker activated');
                return self.clients.claim();
            })
    );
});

// Fetch event - serve from cache when offline
self.addEventListener('fetch', event => {
    const { request } = event;
    const url = new URL(request.url);
    
    // Skip non-GET requests
    if (request.method !== 'GET') {
        return;
    }
    
    // Skip chrome-extension and other non-http requests
    if (!url.protocol.startsWith('http')) {
        return;
    }
    
    event.respondWith(
        caches.match(request)
            .then(response => {
                // Return cached version if available
                if (response) {
                    console.log('Serving from cache:', request.url);
                    return response;
                }
                
                // Try to fetch from network
                return fetch(request)
                    .then(networkResponse => {
                        // Check if response is valid
                        if (!networkResponse || networkResponse.status !== 200 || 
                            networkResponse.type !== 'basic') {
                            return networkResponse;
                        }
                        
                        // Clone the response
                        const responseToCache = networkResponse.clone();
                        
                        // Cache dynamic content
                        caches.open(DYNAMIC_CACHE_NAME)
                            .then(cache => {
                                cache.put(request, responseToCache);
                            });
                        
                        return networkResponse;
                    })
                    .catch(error => {
                        console.log('Network request failed:', request.url, error);
                        
                        // Return offline page for navigation requests
                        if (request.mode === 'navigate') {
                            return caches.match('/index.html');
                        }
                        
                        // Return a custom offline response for other requests
                        return new Response(
                            JSON.stringify({
                                error: 'Offline',
                                message: 'This resource is not available offline',
                                url: request.url
                            }),
                            {
                                status: 503,
                                statusText: 'Service Unavailable',
                                headers: {
                                    'Content-Type': 'application/json'
                                }
                            }
                        );
                    });
            })
    );
});

// Background sync for offline data
self.addEventListener('sync', event => {
    console.log('Background sync triggered:', event.tag);
    
    if (event.tag === 'sync-training-data') {
        event.waitUntil(syncTrainingData());
    } else if (event.tag === 'sync-messages') {
        event.waitUntil(syncMessages());
    }
});

// Sync training data when back online
async function syncTrainingData() {
    try {
        const trainingData = await getStoredData('pendingTrainingData');
        if (trainingData && trainingData.length > 0) {
            console.log('Syncing training data:', trainingData.length, 'items');
            
            // In a real app, this would send data to server
            // For now, we'll just mark as synced
            await clearStoredData('pendingTrainingData');
            console.log('Training data synced successfully');
        }
    } catch (error) {
        console.error('Error syncing training data:', error);
    }
}

// Sync messages when back online
async function syncMessages() {
    try {
        const messages = await getStoredData('pendingMessages');
        if (messages && messages.length > 0) {
            console.log('Syncing messages:', messages.length, 'items');
            
            // In a real app, this would send messages to server
            // For now, we'll just mark as synced
            await clearStoredData('pendingMessages');
            console.log('Messages synced successfully');
        }
    } catch (error) {
        console.error('Error syncing messages:', error);
    }
}

// Push notification handling
self.addEventListener('push', event => {
    console.log('Push notification received:', event);
    
    const options = {
        body: event.data ? event.data.text() : 'New notification from Athlete App',
        icon: '/icons/icon-192x192.png',
        badge: '/icons/icon-72x72.png',
        vibrate: [100, 50, 100],
        data: {
            dateOfArrival: Date.now(),
            primaryKey: 1
        },
        actions: [
            {
                action: 'explore',
                title: 'View Details',
                icon: '/icons/icon-192x192.png'
            },
            {
                action: 'close',
                title: 'Close',
                icon: '/icons/icon-192x192.png'
            }
        ]
    };
    
    event.waitUntil(
        self.registration.showNotification('Athlete App', options)
    );
});

// Notification click handling
self.addEventListener('notificationclick', event => {
    console.log('Notification clicked:', event);
    
    event.notification.close();
    
    if (event.action === 'explore') {
        // Open the app
        event.waitUntil(
            clients.openWindow('/')
        );
    } else if (event.action === 'close') {
        // Just close the notification
        return;
    } else {
        // Default action - open the app
        event.waitUntil(
            clients.openWindow('/')
        );
    }
});

// Message handling from main thread
self.addEventListener('message', event => {
    console.log('Service Worker received message:', event.data);
    
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    } else if (event.data && event.data.type === 'GET_VERSION') {
        event.ports[0].postMessage({ version: CACHE_NAME });
    } else if (event.data && event.data.type === 'CACHE_DATA') {
        cacheUserData(event.data.key, event.data.data);
    }
});

// Cache user data for offline access
async function cacheUserData(key, data) {
    try {
        const cache = await caches.open(DYNAMIC_CACHE_NAME);
        const response = new Response(JSON.stringify(data), {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        await cache.put(`/data/${key}`, response);
        console.log('User data cached:', key);
    } catch (error) {
        console.error('Error caching user data:', error);
    }
}

// Get stored data from IndexedDB (simplified version)
async function getStoredData(key) {
    try {
        // In a real implementation, this would use IndexedDB
        // For now, we'll use a simple approach
        return null;
    } catch (error) {
        console.error('Error getting stored data:', error);
        return null;
    }
}

// Clear stored data
async function clearStoredData(key) {
    try {
        // In a real implementation, this would clear from IndexedDB
        console.log('Clearing stored data:', key);
    } catch (error) {
        console.error('Error clearing stored data:', error);
    }
}

// Periodic background sync (if supported)
self.addEventListener('periodicsync', event => {
    console.log('Periodic sync triggered:', event.tag);
    
    if (event.tag === 'sync-data') {
        event.waitUntil(syncAllData());
    }
});

// Sync all pending data
async function syncAllData() {
    try {
        await syncTrainingData();
        await syncMessages();
        console.log('All data synced successfully');
    } catch (error) {
        console.error('Error syncing all data:', error);
    }
}

// Handle app updates
self.addEventListener('message', event => {
    if (event.data && event.data.type === 'UPDATE_AVAILABLE') {
        console.log('Update available, notifying clients');
        
        // Notify all clients about the update
        self.clients.matchAll().then(clients => {
            clients.forEach(client => {
                client.postMessage({
                    type: 'UPDATE_AVAILABLE',
                    version: event.data.version
                });
            });
        });
    }
});

console.log('Service Worker loaded successfully');
