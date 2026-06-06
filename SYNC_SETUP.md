# গণিত বিভাগ ওয়েবসাইট - রিয়েল-টাইম ডেটা সিঙ্ক সেটআপ গাইড

## সমস্যা
এক ডিভাইস থেকে আপডেট দিলে অন্য ডিভাইসে আপডেট হয় না।

## সমাধান
**Firebase Realtime Database** এবং **রিয়েল-টাইম লিসেনার** ব্যবহার করে সব ডিভাইসে তাৎক্ষণিক সিঙ্ক করা।

---

## ধাপ 1: Firebase প্রজেক্ট তৈরি করুন

### 1.1 Firebase Console এ লগইন করুন
- https://console.firebase.google.com এ যান
- গুগল অ্যাকাউন্ট দিয়ে লগইন করুন

### 1.2 নতুন প্রজেক্ট তৈরি করুন
1. **"নতুন প্রজেক্ট তৈরি করুন"** ক্লিক করুন
2. প্রজেক্ট নাম দিন: `গুরুদয়াল-গণিত-বিভাগ`
3. **Continue** ক্লিক করুন
4. বাকি সেটিংস ডিফল্ট রেখে **Create project** ক্লিক করুন

### 1.3 Realtime Database তৈরি করুন
1. বাম দিকের মেনু থেকে **Build > Realtime Database** ক্লিক করুন
2. **Create Database** ক্লিক করুন
3. Location: `asia-southeast1` (Bangladesh এর কাছাকাছি)
4. Security Rules: **Start in test mode** (এখন পরে সুরক্ষিত করবেন)
5. **Enable** ক্লিক করুন

---

## ধাপ 2: Firebase কনফিগারেশন পান

### 2.1 Web App যোগ করুন
1. প্রজেক্ট ড্যাশবোর্ড থেকে **Project settings** (গিয়ার আইকন) ক্লিক করুন
2. **Your apps** সেকশনে যান
3. **Web** আইকন ক্লিক করুন
4. অ্যাপ নিকনেম দিন: `গণিত-বিভাগ-ওয়েবসাইট`
5. **Register app** ক্লিক করুন

### 2.2 কনফিগারেশন কপি করুন
নিম্নলিখিত ধরনের কনফিগারেশন পাবেন:
```javascript
{
  "apiKey": "AIzaSyxxxxxxxxxxxxxxxxxxxxxxxxx",
  "authDomain": "your-project.firebaseapp.com",
  "databaseURL": "https://your-project.firebaseio.com",
  "projectId": "your-project-id",
  "storageBucket": "your-project.appspot.com",
  "messagingSenderId": "123456789",
  "appId": "1:123456789:web:abcdefg123456"
}
```

---

## ধাপ 3: কনফিগারেশন ফাইল আপডেট করুন

`firebase-config.js` ফাইল খুলুন এবং নিম্নলিখিত মান গুলো পূরণ করুন:

```javascript
window.MATH_SITE_FIREBASE_CONFIG = {
  apiKey: "আপনার_apiKey_এখানে",
  authDomain: "আপনার_authDomain_এখানে",
  databaseURL: "আপনার_databaseURL_এখানে",
  projectId: "আপনার_projectId_এখানে",
  storageBucket: "আপনার_storageBucket_এখানে",
  messagingSenderId: "আপনার_messagingSenderId_এখানে",
  appId: "আপনার_appId_এখানে"
};
```

---

## ধাপ 4: HTML এ স্ক্রিপ্ট যোগ করুন

`index.html` এর `<head>` সেকশনে নিম্নলিখিত যোগ করুন (অন্যান্য স্ক্রিপ্টের পরে):

```html
<!-- Firebase -->
<script src="https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js"></script>
<script src="https://www.gstatic.com/firebasejs/9.23.0/firebase-database.js"></script>

<!-- Firebase Config -->
<script src="firebase-config.js"></script>

<!-- Sync Managers -->
<script src="sync-manager.js"></script>
<script src="data-sync-handler.js"></script>
<script src="admin-sync.js"></script>
```

---

## ধাপ 5: এডমিন প্যানেলে ডেটা সংরক্ষণের সংযোগ তৈরি করুন

যখন এডমিন নোটিশ, পরীক্ষা, অ্যাসাইনমেন্ট ইত্যাদি সংরক্ষণ করে, নিম্নলিখিত ফাংশন ব্যবহার করুন:

### নোটিশ সংরক্ষণ করুন
```javascript
await saveNotice({
  id: 'notice-1',
  title: 'নোটিশ শিরোনাম',
  content: 'নোটিশ বিষয়বস্তু',
  date: '2025-06-06',
  year: '১ম বর্ষ', // null = সব বর্ষের জন্য
  badge: 'নতুন' // 'গুরুত্বপূর্ণ' ইত্যাদি
});
```

### পরীক্ষা সংরক্ষণ করুন
```javascript
await saveExam({
  subject: 'গণিত-১',
  type: 'ফাইনাল',
  year: '১ম বর্ষ',
  date: '2025-06-15',
  time: '১০:০০ AM',
  room: 'ক-১০১'
});
```

### অ্যাসাইনমেন্ট সংরক্ষণ করুন
```javascript
await saveAssignment({
  title: 'অ্যাসাইনমেন্ট ১',
  description: 'বর্ণনা',
  year: '১ম বর্ষ',
  subject: 'গণিত-১',
  dueDate: '2025-06-20'
});
```

---

## ধাপ 6: পরীক্ষা করুন

1. **দুটি ব্রাউজার/ডিভাইসে সাইট খুলুন**
2. **এক ডিভাইস থেকে নোটিশ যোগ করুন**
3. **অন্য ডিভাইসে তাৎক্ষণিক আপডেট দেখবেন**

---

## উন্নত বৈশিষ্ট্য

### সিঙ্ক স্ট্যাটাস চেক করুন
```javascript
const status = getSyncStatus();
console.log('Firebase সংযুক্ত:', status.isConnected);
console.log('ডিভাইস ID:', status.deviceId);
console.log('ডেটা সংখ্যা:', status.dataCount);
```

### ম্যানুয়ালি সিঙ্ক করুন
```javascript
await syncAllData();
```

### নির্দিষ্ট ডেটা পান
```javascript
const notices = syncManager.getData('notices');
```

---

## Security Rules (নিরাপত্তা)

⚠️ **গুরুত্বপূর্ণ**: Test mode-এ আপনার ডাটাবেস সবার জন্য খোলা আছে। নিরাপত্তার জন্য:

### Firebase Console এ যান
1. **Realtime Database** > **Rules** ট্যাব
2. নিম্নলিখিক নিয়ম যোগ করুন:

```json
{
  "rules": {
    "notices": {
      ".read": true,
      ".write": "root.child('adminUsers').child(auth.uid).exists()"
    },
    "exams": {
      ".read": true,
      ".write": "root.child('adminUsers').child(auth.uid).exists()"
    },
    "assignments": {
      ".read": true,
      ".write": "root.child('adminUsers').child(auth.uid).exists()"
    },
    "practicals": {
      ".read": true,
      ".write": "root.child('adminUsers').child(auth.uid).exists()"
    },
    "routine": {
      ".read": true,
      ".write": "root.child('adminUsers').child(auth.uid).exists()"
    }
  }
}
```

3. **Publish** ক্লিক করুন

---

## সমস্যা সমাধান

### ডেটা সিঙ্ক না হলে
1. Firebase কনফিগারেশন সঠিক কিনা চেক করুন
2. ব্রাউজার কনসোল খুলুন (F12) এবং ত্রুটি দেখুন
3. Firebase Database এ ডেটা আছে কিনা দেখুন

### অফলাইন কাজ করে না
- অফলাইনে localStorage-এ ডেটা সংরক্ষিত থাকে
- ইন্টারনেট আসলে স্বয়ংক্রিয় সিঙ্ক হবে

### একাধিক ট্যাব সিঙ্ক না হলে
- Ensure BroadcastChannel সমর্থিত (সব আধুনিক ব্রাউজার)
- আলাদা অরিজিন থাকলে আলাদা সিঙ্ক হবে

---

## যোগাযোগ ও সহায়তা

যদি কোনো সমস্যা হয়:
1. ব্রাউজার কনসোল দেখুন (F12)
2. Firebase Console এ Database রুলস চেক করুন
3. ডকুমেন্টেশন পড়ুন: https://firebase.google.com/docs/database

---

**সফল সেটআপের পর, সব ডিভাইসে তাৎক্ষণিক ডেটা সিঙ্ক পাবেন! 🎉**
