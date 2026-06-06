/**
 * রিয়েল-টাইম ডেটা হ্যান্ডলার
 * নোটিশ, পরীক্ষা, অ্যাসাইনমেন্ট ইত্যাদির রিয়েল-টাইম সিঙ্ক
 */

class DataSyncHandler {
  constructor() {
    this.dataCache = {};
    this.setupListeners();
  }

  /**
   * সব ডেটার জন্য লিসেনার সেটআপ করুন
   */
  setupListeners() {
    // নোটিশ সিঙ্ক করুন
    syncManager.listenToData('notices', (data) => {
      if (data) {
        this.dataCache.notices = data;
        this.updateNoticesUI(data);
      }
    });

    // পরীক্ষা সিঙ্ক করুন
    syncManager.listenToData('exams', (data) => {
      if (data) {
        this.dataCache.exams = data;
        this.updateExamsUI(data);
      }
    });

    // অ্যাসাইনমেন্ট সিঙ্ক করুন
    syncManager.listenToData('assignments', (data) => {
      if (data) {
        this.dataCache.assignments = data;
        this.updateAssignmentsUI(data);
      }
    });

    // ব্যবহারিক ক্লাস সিঙ্ক করুন
    syncManager.listenToData('practicals', (data) => {
      if (data) {
        this.dataCache.practicals = data;
        this.updatePracticalsUI(data);
      }
    });

    // ক্লাস রুটিন সিঙ্ক করুন
    syncManager.listenToData('routine', (data) => {
      if (data) {
        this.dataCache.routine = data;
        this.updateRoutineUI(data);
      }
    });
  }

  /**
   * নোটিশ আপডেট করুন এবং UI রিফ্রেশ করুন
   */
  updateNoticesUI(notices) {
    console.log('📢 নোটিশ আপডেট:', notices);

    const homeNoticeBoardEl = document.getElementById('homeNoticeBoard');
    const fullNoticeListEl = document.getElementById('fullNoticeList');

    if (!notices || Object.keys(notices).length === 0) {
      return; // কোনো নোটিশ নেই
    }

    // সব নোটিশকে array-তে রূপান্তরিত করুন
    const noticesArray = Object.values(notices).sort((a, b) => {
      return new Date(b.date) - new Date(a.date);
    });

    // হোম পেজের জন্য সাম্প্রতিক 3টি নোটিশ
    if (homeNoticeBoardEl) {
      const recentNotices = noticesArray.slice(0, 3);
      homeNoticeBoardEl.innerHTML = recentNotices
        .map(notice => this.renderNoticeItem(notice))
        .join('');
    }

    // নোটিশ পেজের জন্য সব নোটিশ
    if (fullNoticeListEl) {
      fullNoticeListEl.innerHTML = noticesArray
        .map(notice => `
          <li>
            <strong>${notice.title}</strong>
            <p>${notice.content}</p>
            <div class="ndate">📅 ${new Date(notice.date).toLocaleDateString('bn-BD')}</div>
          </li>
        `)
        .join('');
    }

    console.log('✅ নোটিশ UI আপডেট হয়েছে');
  }

  /**
   * পরীক্ষার তথ্য আপডেট করুন
   */
  updateExamsUI(exams) {
    console.log('📝 পরীক্ষা আপডেট:', exams);

    if (!exams || Object.keys(exams).length === 0) return;

    const upcomingExamBoardEl = document.getElementById('upcomingExamBoard');
    if (!upcomingExamBoardEl) return;

    const examsArray = Object.values(exams)
      .filter(exam => new Date(exam.date) > new Date())
      .sort((a, b) => new Date(a.date) - new Date(b.date));

    if (examsArray.length === 0) {
      upcomingExamBoardEl.innerHTML = `
        <div class="notice-item">
          <div class="notice-date">--</div>
          <div class="notice-text">আসন্ন পরীক্ষা নেই</div>
        </div>
      `;
      return;
    }

    upcomingExamBoardEl.innerHTML = examsArray
      .map(exam => {
        const date = new Date(exam.date);
        const day = date.toLocaleDateString('bn-BD', { day: '2-digit' });
        const month = date.toLocaleDateString('bn-BD', { month: 'short' });

        return `
          <div class="notice-item">
            <div class="notice-date">${day}<br>${month}</div>
            <div class="notice-text">
              <strong>${exam.subject}</strong> - ${exam.type}<br>
              <span style="font-size: 12px; color: #546e7a;">বর্ষ: ${exam.year}</span>
            </div>
          </div>
        `;
      })
      .join('');

    console.log('✅ পরীক্ষা UI আপডেট হয়েছে');
  }

  /**
   * অ্যাসাইনমেন্ট আপডেট করুন
   */
  updateAssignmentsUI(assignments) {
    console.log('📄 অ্যাসাইনমেন্ট আপডেট:', assignments);

    if (!assignments || Object.keys(assignments).length === 0) return;

    const homeBoardEl = document.getElementById('homeAssignmentBoard');
    if (!homeBoardEl) return;

    const assignmentsArray = Object.values(assignments)
      .sort((a, b) => new Date(b.dueDate) - new Date(a.dueDate));

    if (assignmentsArray.length === 0) return;

    homeBoardEl.innerHTML = `
      <div class="notice-board">
        ${assignmentsArray.slice(0, 3)
          .map(assign => {
            const dueDate = new Date(assign.dueDate);
            const day = dueDate.toLocaleDateString('bn-BD', { day: '2-digit' });
            const month = dueDate.toLocaleDateString('bn-BD', { month: 'short' });

            return `
              <div class="notice-item">
                <div class="notice-date">${day}<br>${month}</div>
                <div class="notice-text">
                  <strong>${assign.title}</strong><br>
                  <span style="font-size: 12px; color: #546e7a;">বর্ষ: ${assign.year}</span>
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
    `;

    console.log('✅ অ্যাসাইনমেন্ট UI আপডেট হয়েছে');
  }

  /**
   * ব্যবহারিক ক্লাস আপডেট করুন
   */
  updatePracticalsUI(practicals) {
    console.log('🔬 ব্যবহারিক আপডেট:', practicals);

    if (!practicals || Object.keys(practicals).length === 0) return;

    const boardEl = document.getElementById('upcomingPracticalClassBoard');
    if (!boardEl) return;

    const practicalsArray = Object.values(practicals)
      .filter(p => new Date(p.date) > new Date())
      .sort((a, b) => new Date(a.date) - new Date(b.date));

    if (practicalsArray.length === 0) return;

    boardEl.innerHTML = practicalsArray
      .map(practical => {
        const date = new Date(practical.date);
        const day = date.toLocaleDateString('bn-BD', { day: '2-digit' });
        const month = date.toLocaleDateString('bn-BD', { month: 'short' });

        return `
          <div class="notice-item">
            <div class="notice-date">${day}<br>${month}</div>
            <div class="notice-text">
              <strong>${practical.title}</strong><br>
              <span style="font-size: 12px; color: #546e7a;">বর্ষ: ${practical.year}</span>
            </div>
          </div>
        `;
      })
      .join('');

    console.log('✅ ব্যবহারিক UI আপডেট হয়েছে');
  }

  /**
   * ক্লাস রুটিন আপডেট করুন
   */
  updateRoutineUI(routine) {
    console.log('🗓️ রুটিন আপডেট:', routine);
    // এটি modal এ দেখানো হয়, এখানে cache শুধু রাখা হয়
  }

  /**
   * নোটিশ আইটেম রেন্ডার করুন
   */
  renderNoticeItem(notice) {
    const date = new Date(notice.date);
    const day = date.toLocaleDateString('bn-BD', { day: '2-digit' });
    const month = date.toLocaleDateString('bn-BD', { month: 'short' });

    return `
      <div class="notice-item">
        <div class="notice-date">${day}<br>${month}</div>
        <div class="notice-text">
          ${notice.badge ? `<span class="notice-badge ${notice.badge}">● ${notice.badge}</span><br>` : ''}
          ${notice.title}
        </div>
      </div>
    `;
  }

  /**
   * শিক্ষার্থীর জন্য ফিল্টার করা ডেটা পান
   */
  getStudentUpdates(year) {
    const updates = {
      notices: [],
      exams: [],
      assignments: [],
      practicals: []
    };

    if (this.dataCache.notices) {
      updates.notices = Object.values(this.dataCache.notices)
        .filter(n => !n.year || n.year === year);
    }

    if (this.dataCache.exams) {
      updates.exams = Object.values(this.dataCache.exams)
        .filter(e => e.year === year && new Date(e.date) > new Date());
    }

    if (this.dataCache.assignments) {
      updates.assignments = Object.values(this.dataCache.assignments)
        .filter(a => a.year === year);
    }

    if (this.dataCache.practicals) {
      updates.practicals = Object.values(this.dataCache.practicals)
        .filter(p => p.year === year && new Date(p.date) > new Date());
    }

    return updates;
  }
}

// Global instance
const dataSync = new DataSyncHandler();

// প্রাথমিক ডেটা লোড করুন
document.addEventListener('DOMContentLoaded', () => {
  console.log('📡 প্রাথমিক ডেটা লোড করছি...');
  
  // সব ডেটা load করার জন্য একটু অপেক্ষা করুন
  setTimeout(() => {
    if (dataSync.dataCache.notices) {
      dataSync.updateNoticesUI(dataSync.dataCache.notices);
    }
    if (dataSync.dataCache.exams) {
      dataSync.updateExamsUI(dataSync.dataCache.exams);
    }
  }, 1000);
});
