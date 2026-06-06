# দ্রুত শুরু করার গাইড - 3 ধাপে

## আপনার কাজ সম্পূর্ণ হয়েছে! ✓

সব প্রয়োজনীয় ফাইল এবং কোড যোগ করা হয়েছে। এখন শুধুমাত্র Firebase কনফিগ দিতে হবে।

---

## ধাপ ১: Firebase প্রজেক্ট তৈরি করুন (5 মিনিট)

```
1. https://console.firebase.google.com খুলুন
2. "নতুন প্রজেক্ট তৈরি করুন" → "গুরুদয়াল-গণিত-বিভাগ"
3. "Build > Realtime Database" → "তৈরি করুন"
4. Location: asia-southeast1
5. Security Rules: Test mode চালু করুন
```

---

## ধাপ ২: কনফিগারেশন কপি করুন (2 মিনিট)

```
1. Firebase Console → Project Settings (গিয়ার আইকন)
2. "Your apps" → "Web" আইকন ক্লিক
3. কনফিগারেশন কপি করুন (দেখতে এরকম:)

{
  "apiKey": "AIzaSyxxxxxxxxxxxxxxxxxx",
  "authDomain": "your-project.firebaseapp.com",
  "databaseURL": "https://your-project.firebaseio.com",
  "projectId": "your-project",
  "storageBucket": "your-project.appspot.com",
  "messagingSenderId": "123456789",
  "appId": "1:123456789:web:abcdefg"
}
```

---

## ধাপ ৩: firebase-config.js এ পেস্ট করুন (1 মিনিট)

ফাইল খুলুন: `firebase-config.js`

খুঁজুন এই অংশটি:
```javascript
window.MATH_SITE_FIREBASE_CONFIG = {
  apiKey: "AIzaSyxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
  authDomain: "your-project.firebaseapp.com",
  databaseURL: "https://your-project.firebaseio.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdefg123456"
};
```

প্রতিটি মান আপনার Firebase থেকে কপি করা মান দিয়ে প্রতিস্থাপন করুন।

---

## পরীক্ষা করুন! ✓

```
1. আপনার ওয়েবসাইট খুলুন
2. দুটি ব্রাউজার/ট্যাবে খুলুন
3. এক জায়গা থেকে নোটিশ যোগ করুন
4. অন্য জায়গায় তাৎক্ষণিক আপডেট দেখুন!

✅ সম্পন্ন!
```

---

## সব ফাইল যা যোগ হয়েছে

```
d:\গণিত\
├── index.html ........................ ✅ আপডেট (Firebase scripts যোগ)
├── firebase-config.js ................ ✅ আপডেট (নির্দেশনা সহ)
├── sync-manager.js (নতুন) ........... ✅ রিয়েল-টাইম সিঙ্ক ইঞ্জিন
├── data-sync-handler.js (নতুন) .... ✅ লাইভ আপডেট হ্যান্ডলার
├── admin-sync.js (নতুন) ............ ✅ এডমিন সেভ ফাংশন
├── SYNC_SETUP.md (নতুন) ............ 📖 বিস্তারিত গাইড
└── README_SYNC.md (নতুন) ........... 📖 সারাংশ এবং ফলাফল
```

---

## এডমিন প্যানেল থেকে ব্যবহার

এখন যখন কোনো নোটিশ/পরীক্ষা/অ্যাসাইনমেন্ট সংরক্ষণ করবেন:

✅ **সব ডিভাইসে তাৎক্ষণিক আপডেট**
✅ **অফলাইন থাকলেও ডেটা হারায় না**
✅ **একাধিক ট্যাবেও সিঙ্ক হয়**

---

## সাহায্যের জন্য

যদি কোনো সমস্যা হয়:
1. SYNC_SETUP.md এর সমস্যা সমাধান বিভাগ পড়ুন
2. Browser Console (F12) খুলে ত্রুটি দেখুন
3. Firebase Database Rules চেক করুন

---

**এখন আপনার ওয়েবসাইটে সম্পূর্ণ রিয়েল-টাইম সিঙ্ক আছে! 🎉**
