/**
 * এডমিন প্যানেল থেকে ডেটা সেভ করার ফাংশন
 * সব ডিভাইসে রিয়েল-টাইম সিঙ্ক হয়
 */

/**
 * নোটিশ যোগ করুন / আপডেট করুন
 */
async function saveNotice(noticeData) {
  try {
    const id = noticeData.id || 'notice-' + Date.now();
    const notice = {
      id,
      title: noticeData.title || '',
      content: noticeData.content || '',
      date: noticeData.date || new Date().toISOString(),
      year: noticeData.year || null, // null = সব বর্ষের জন্য
      badge: noticeData.badge || null // 'নতুন', 'গুরুত্বপূর্ণ' ইত্যাদি
    };

    const path = `notices/${id}`;
    const result = await syncManager.saveData(path, notice);

    if (result.success) {
      console.log('✅ নোটিশ সংরক্ষিত:', id);
      showNotification('✅ নোটিশ সফলভাবে সংরক্ষিত এবং সব ডিভাইসে পাঠানো হয়েছে', 'success');
      return true;
    } else {
      showNotification('❌ নোটিশ সংরক্ষণ ব্যর্থ', 'error');
      return false;
    }
  } catch (error) {
    console.error('Error saving notice:', error);
    showNotification('❌ ত্রুটি: ' + error.message, 'error');
    return false;
  }
}

/**
 * নোটিশ ডিলিট করুন
 */
async function deleteNotice(noticeId) {
  if (!confirm('এই নোটিশ ডিলিট করতে চান?')) return false;

  try {
    const path = `notices/${noticeId}`;
    const result = await syncManager.deleteData(path);

    if (result.success) {
      console.log('✅ নোটিশ ডিলিট হয়েছে:', noticeId);
      showNotification('✅ নোটিশ সফলভাবে ডিলিট করা হয়েছে', 'success');
      return true;
    }
  } catch (error) {
    console.error('Error deleting notice:', error);
    showNotification('❌ ডিলিট করতে ব্যর্থ', 'error');
  }
  return false;
}

/**
 * পরীক্ষা যোগ করুন / আপডেট করুন
 */
async function saveExam(examData) {
  try {
    const id = examData.id || 'exam-' + Date.now();
    const exam = {
      id,
      subject: examData.subject || '',
      type: examData.type || 'ফাইনাল', // 'ফাইনাল', 'ইনকোর্স', 'ক্লাস টেস্ট'
      year: examData.year || '',
      date: examData.date || new Date().toISOString(),
      time: examData.time || '',
      room: examData.room || '',
      notes: examData.notes || ''
    };

    const path = `exams/${id}`;
    const result = await syncManager.saveData(path, exam);

    if (result.success) {
      console.log('✅ পরীক্ষা সংরক্ষিত:', id);
      showNotification('✅ পরীক্ষা সফলভাবে সংরক্ষিত এবং সব ডিভাইসে আপডেট হয়েছে', 'success');
      return true;
    }
  } catch (error) {
    console.error('Error saving exam:', error);
    showNotification('❌ ত্রুটি: ' + error.message, 'error');
  }
  return false;
}

/**
 * অ্যাসাইনমেন্ট যোগ করুন / আপডেট করুন
 */
async function saveAssignment(assignmentData) {
  try {
    const id = assignmentData.id || 'assign-' + Date.now();
    const assignment = {
      id,
      title: assignmentData.title || '',
      description: assignmentData.description || '',
      year: assignmentData.year || '',
      subject: assignmentData.subject || '',
      dueDate: assignmentData.dueDate || new Date().toISOString(),
      instructions: assignmentData.instructions || ''
    };

    const path = `assignments/${id}`;
    const result = await syncManager.saveData(path, assignment);

    if (result.success) {
      console.log('✅ অ্যাসাইনমেন্ট সংরক্ষিত:', id);
      showNotification('✅ অ্যাসাইনমেন্ট সফলভাবে সংরক্ষিত এবং সব ডিভাইসে আপডেট হয়েছে', 'success');
      return true;
    }
  } catch (error) {
    console.error('Error saving assignment:', error);
    showNotification('❌ ত্রুটি: ' + error.message, 'error');
  }
  return false;
}

/**
 * ব্যবহারিক ক্লাস যোগ করুন / আপডেট করুন
 */
async function savePractical(practicalData) {
  try {
    const id = practicalData.id || 'prac-' + Date.now();
    const practical = {
      id,
      title: practicalData.title || '',
      year: practicalData.year || '',
      date: practicalData.date || new Date().toISOString(),
      time: practicalData.time || '',
      room: practicalData.room || '',
      instructor: practicalData.instructor || '',
      notes: practicalData.notes || ''
    };

    const path = `practicals/${id}`;
    const result = await syncManager.saveData(path, practical);

    if (result.success) {
      console.log('✅ ব্যবহারিক ক্লাস সংরক্ষিত:', id);
      showNotification('✅ ব্যবহারিক ক্লাস সফলভাবে আপডেট এবং সব ডিভাইসে সিঙ্ক হয়েছে', 'success');
      return true;
    }
  } catch (error) {
    console.error('Error saving practical:', error);
    showNotification('❌ ত্রুটি: ' + error.message, 'error');
  }
  return false;
}

/**
 * ক্লাস রুটিন যোগ করুন / আপডেট করুন
 */
async function saveRoutine(routineData) {
  try {
    const routine = {
      _updatedAt: new Date().toISOString(),
      ...routineData
    };

    const result = await syncManager.saveData('routine', routine);

    if (result.success) {
      console.log('✅ রুটিন সংরক্ষিত');
      showNotification('✅ ক্লাস রুটিন সফলভাবে সংরক্ষিত এবং সব ডিভাইসে আপডেট হয়েছে', 'success');
      return true;
    }
  } catch (error) {
    console.error('Error saving routine:', error);
    showNotification('❌ ত্রুটি: ' + error.message, 'error');
  }
  return false;
}

/**
 * সিঙ্ক স্ট্যাটাস দেখান
 */
function showNotification(message, type = 'info') {
  // একটি Notification তৈরি করুন (যদি DOM element না থাকে)
  const notificationEl = document.createElement('div');
  notificationEl.className = `notification notification-${type}`;
  notificationEl.textContent = message;
  notificationEl.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 14px 20px;
    border-radius: 8px;
    background: ${type === 'success' ? '#4caf50' : type === 'error' ? '#f44336' : '#2196F3'};
    color: white;
    font-size: 14px;
    font-weight: 600;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    z-index: 10000;
    animation: slideIn 0.3s ease;
  `;

  document.body.appendChild(notificationEl);

  setTimeout(() => {
    notificationEl.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => notificationEl.remove(), 300);
  }, 3000);
}

/**
 * সব ডেটা তাৎক্ষণিকভাবে সিঙ্ক করুন (ম্যানুয়াল)
 */
async function syncAllData() {
  console.log('🔄 সব ডেটা সিঙ্ক করছি...');
  showNotification('⏳ সিঙ্ক করছি...', 'info');
  
  try {
    await syncManager.syncAll();
    showNotification('✅ সব ডেটা সিঙ্ক সম্পন্ন', 'success');
  } catch (error) {
    showNotification('❌ সিঙ্ক ব্যর্থ: ' + error.message, 'error');
  }
}

/**
 * সিঙ্ক স্ট্যাটাস পান
 */
function getSyncStatus() {
  return {
    isConnected: syncManager.isConnected,
    deviceId: syncManager.getDeviceId(),
    dataCount: Object.keys(localStorage).filter(k => k.startsWith('sync:')).length
  };
}

/**
 * CSS অ্যানিমেশন যোগ করুন
 */
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);
