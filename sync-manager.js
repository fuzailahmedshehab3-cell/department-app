/**
 * রিয়েল-টাইম ডেটা সিঙ্ক ম্যানেজার
 * সব ডিভাইসে ডেটা সিঙ্ক্রোনাইজ করে
 */

class SyncManager {
  constructor() {
    this.db = null;
    this.isConnected = false;
    this.listeners = {};
    this.syncInProgress = new Set();
    this.retryCount = {};
    this.maxRetries = 3;
    this.retryDelay = 2000; // 2 seconds
    
    this.initFirebase();
    this.setupBroadcastChannel();
  }

  initFirebase() {
    try {
      const config = window.MATH_SITE_FIREBASE_CONFIG;
      
      if (!config || !config.apiKey) {
        console.warn('Firebase config not set. Using localStorage only.');
        this.useLocalStorageMode();
        return;
      }

      // Initialize Firebase
      if (!firebase.apps.length) {
        firebase.initializeApp(config);
      }

      this.db = firebase.database();
      this.isConnected = true;

      // Listen to connection state
      this.db.ref('.info/connected').on('value', (snapshot) => {
        if (snapshot.val() === true) {
          this.isConnected = true;
          console.log('✅ Firebase সংযোগ সফল');
          this.syncAll();
        } else {
          this.isConnected = false;
          console.warn('❌ Firebase সংযোগ বিচ্ছিন্ন');
        }
      });
    } catch (error) {
      console.error('Firebase initialization error:', error);
      this.useLocalStorageMode();
    }
  }

  useLocalStorageMode() {
    console.log('📝 শুধুমাত্র localStorage ব্যবহার করছি');
    this.isConnected = false;
  }

  setupBroadcastChannel() {
    try {
      this.channel = new BroadcastChannel('math-dept-sync');
      this.channel.onmessage = (event) => {
        console.log('📡 অন্য ট্যাব থেকে ডেটা পেয়েছি:', event.data);
        this.handleRemoteUpdate(event.data);
      };
    } catch (error) {
      console.warn('BroadcastChannel not supported', error);
    }
  }

  /**
   * কোনো ডেটা সেভ করুন
   */
  async saveData(path, data, options = {}) {
    const { broadcastToTabs = true, notifySync = true } = options;

    try {
      // Add metadata
      const dataWithMeta = {
        ...data,
        _updatedAt: new Date().toISOString(),
        _deviceId: this.getDeviceId(),
        _version: data._version ? data._version + 1 : 1
      };

      // Save to localStorage
      localStorage.setItem(`sync:${path}`, JSON.stringify(dataWithMeta));

      // Broadcast to other tabs
      if (broadcastToTabs && this.channel) {
        this.channel.postMessage({
          type: 'update',
          path,
          data: dataWithMeta
        });
      }

      // Save to Firebase if connected
      if (this.isConnected && this.db) {
        await this.db.ref(path).set(dataWithMeta);
        console.log(`✅ Firebase-এ সেভ হয়েছে: ${path}`);
      }

      if (notifySync) {
        this.notifySync('ok', `${path} আপডেট হয়েছে`);
      }

      return { success: true, path };
    } catch (error) {
      console.error(`Error saving to ${path}:`, error);
      this.notifySync('error', `আপডেট ব্যর্থ: ${error.message}`);
      return { success: false, error: error.message };
    }
  }

  /**
   * ডেটা পান
   */
  getData(path) {
    try {
      const stored = localStorage.getItem(`sync:${path}`);
      if (stored) {
        return JSON.parse(stored);
      }
      return null;
    } catch (error) {
      console.error(`Error getting ${path}:`, error);
      return null;
    }
  }

  /**
   * রিয়েল-টাইম লিসেনার সেটআপ করুন
   */
  listenToData(path, callback) {
    // Store callback for later use
    if (!this.listeners[path]) {
      this.listeners[path] = [];
    }
    this.listeners[path].push(callback);

    // Set up Firebase listener if connected
    if (this.isConnected && this.db) {
      this.db.ref(path).on('value', (snapshot) => {
        const data = snapshot.val();
        console.log(`📡 Firebase থেকে আপডেট: ${path}`, data);
        
        // Save to localStorage
        if (data) {
          localStorage.setItem(`sync:${path}`, JSON.stringify(data));
        }

        // Call all callbacks
        if (this.listeners[path]) {
          this.listeners[path].forEach(cb => cb(data));
        }

        // Broadcast to other tabs
        if (this.channel) {
          this.channel.postMessage({
            type: 'listen-update',
            path,
            data
          });
        }
      });
    } else {
      // Load from localStorage initially
      const data = this.getData(path);
      if (data) {
        callback(data);
      }
    }

    // Return unsubscribe function
    return () => {
      if (this.listeners[path]) {
        this.listeners[path] = this.listeners[path].filter(cb => cb !== callback);
      }
      if (this.listeners[path].length === 0 && this.isConnected && this.db) {
        this.db.ref(path).off('value');
      }
    };
  }

  /**
   * সব ডেটা একসাথে সিঙ্ক করুন
   */
  async syncAll() {
    try {
      const keys = Object.keys(localStorage);
      const syncKeys = keys.filter(k => k.startsWith('sync:'));

      for (const key of syncKeys) {
        const path = key.replace('sync:', '');
        const data = this.getData(path);

        if (data && this.db) {
          await this.db.ref(path).set(data);
        }
      }

      console.log(`✅ ${syncKeys.length} টি ডেটা সিঙ্ক হয়েছে`);
      this.notifySync('ok', 'সব ডেটা সিঙ্ক হয়েছে');
    } catch (error) {
      console.error('Sync error:', error);
      this.notifySync('error', 'সিঙ্ক ব্যর্থ হয়েছে');
    }
  }

  /**
   * দূরবর্তী আপডেট পরিচালনা করুন
   */
  handleRemoteUpdate(message) {
    const { type, path, data } = message;

    if (type === 'update' || type === 'listen-update') {
      if (this.listeners[path]) {
        this.listeners[path].forEach(cb => cb(data));
      }
    }
  }

  /**
   * ডিভাইসের অনন্য আইডি পান
   */
  getDeviceId() {
    let deviceId = localStorage.getItem('device-id');
    if (!deviceId) {
      deviceId = 'device-' + Math.random().toString(36).substr(2, 9);
      localStorage.setItem('device-id', deviceId);
    }
    return deviceId;
  }

  /**
   * সিঙ্ক স্ট্যাটাস দেখান
   */
  notifySync(status, message) {
    const statusEl = document.getElementById('syncStatus');
    if (!statusEl) return;

    statusEl.className = `sync-status ${status}`;
    statusEl.textContent = message;

    if (status === 'ok') {
      setTimeout(() => {
        statusEl.style.display = 'none';
      }, 3000);
    }
  }

  /**
   * অফলাইন সিঙ্ক - ইন্টারনেট আসলে পাঠান
   */
  setupOfflineSync() {
    window.addEventListener('online', () => {
      console.log('🌐 ইন্টারনেট সংযোগ পুনরুদ্ধার হয়েছে');
      this.syncAll();
    });

    window.addEventListener('offline', () => {
      console.log('⚠️ ইন্টারনেট সংযোগ বিচ্ছিন্ন');
      this.notifySync('warn', 'অফলাইন - পরে সিঙ্ক হবে');
    });
  }

  /**
   * ডেটা ডিলিট করুন
   */
  async deleteData(path) {
    try {
      localStorage.removeItem(`sync:${path}`);

      if (this.isConnected && this.db) {
        await this.db.ref(path).remove();
      }

      if (this.channel) {
        this.channel.postMessage({
          type: 'delete',
          path
        });
      }

      return { success: true };
    } catch (error) {
      console.error(`Error deleting ${path}:`, error);
      return { success: false, error: error.message };
    }
  }
}

// Global instance
const syncManager = new SyncManager();
syncManager.setupOfflineSync();
