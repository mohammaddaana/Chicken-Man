// ==========================================================================
// تشيكن مان — لوحة التحكم والإدارة (Admin Management)
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {

  // 🔑 بيانات دخول الأدمن
  const ADMIN_CREDS = {
    user: 'admin',
    pass: 'admin123'
  };

  // المساعدة للوصول للتخزين العام Store
  function getStore() {
    return window.Store || {
      getUsers(){ try { return JSON.parse(localStorage.getItem('cm_users')) || {}; } catch(e){ return {}; } },
      saveUsers(u){ localStorage.setItem('cm_users', JSON.stringify(u)); }
    };
  }

  // 1. فحص حالة الدخول
  function isAdminLoggedIn() {
    return localStorage.getItem('cm_admin_session') === 'true';
  }

  // 2. بناء الواجهة
  function renderAdminDashboard() {
    const adminApp = document.getElementById('adminApp');
    if (!adminApp) return;

    if (!isAdminLoggedIn()) {
      // 🔒 واجهة تسجيل الدخول
      adminApp.innerHTML = `
        <div class="admin-login-box">
          <h2>دخول لوحة التحكم </h2>

          <form id="adminLoginForm">
            <input type="text" id="adminUser" placeholder="اسم المستخدم" required autocomplete="off">
            <input type="password" id="adminPass" placeholder="كلمة المرور" required>
            <button type="submit" class="btn btn-call">تسجيل الدخول</button>

            
            <p id="adminLoginMsg" style="color:#e74c3c; font-weight:bold; margin-top:12px; font-size:14px; min-height:20px;"></p>
          </form>
        </div>
      `;

      // ربط الحدث بالنموذج
      const loginForm = document.getElementById('adminLoginForm');
      loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const userInput = document.getElementById('adminUser').value.trim();
        const passInput = document.getElementById('adminPass').value.trim();
        const msgEl = document.getElementById('adminLoginMsg');

        // التحقق الصحيح بدون مشكلة الفراغات
        if (userInput === ADMIN_CREDS.user && passInput === ADMIN_CREDS.pass) {
          localStorage.setItem('cm_admin_session', 'true');
          renderAdminDashboard();
        } else {
          msgEl.textContent = 'بيانات الدخول غير صحيحة!';
        }
      });

    } else {
      // 🔓 واجهة الجدول والإدارة
      const Store = getStore();
      const users = Store.getUsers();
      const userList = Object.values(users);

      let rowsHTML = '';
      if (userList.length === 0) {
        rowsHTML = `<tr><td colspan="5" style="text-align:center; padding:20px; color:#777;">لا يوجد عملاء مسجلين حالياً</td></tr>`;
      } else {


        userList.forEach(u => {
          rowsHTML += `
            <tr data-phone="${u.phone}">
              <td><b>${u.name}</b></td>
              <td dir="ltr" style="text-align:right;">${u.phone}</td>
              <td style="color: var(--gold-bright); font-weight: bold; font-size: 15px;">${u.points || 0} نقطة</td>
              <td>
                <button type="button" class="btn-add-pts">+ تعديل النقاط</button>
              </td>
              <td>
                <button type="button" class="btn-del-usr"><i class="fa-solid fa-trash"></i> حذف</button>
              </td>
            </tr>
          `;
        });
      




      }

      adminApp.innerHTML = `
        <div class="admin-dashboard">
          <div class="admin-header">
            <h2>لوحة إدارة عملاء تشيكن مان </h2>
            <button type="button" id="adminLogoutBtn" class="btn btn-logout">تسجيل الخروج</button>
          </div>

          <div class="table-responsive">
            <table>
              <thead>
                <tr>
                  <th>اسم العميل</th>
                  <th>رقم الهاتف</th>
                  <th>رصيد النقاط</th>
                  <th>إضافة/خصم نقاط</th>
                  <th>إجراءات</th>
                </tr>
              </thead>
              <tbody id="usersTableBody">
                ${rowsHTML}
              </tbody>
            </table>
          </div>
        </div>
      `;

      // زر الخروج
      document.getElementById('adminLogoutBtn').addEventListener('click', () => {
        localStorage.removeItem('cm_admin_session');
        renderAdminDashboard();
      });

      // أحداث جدول العملاء
      const tableBody = document.getElementById('usersTableBody');
      tableBody.addEventListener('click', (e) => {
        const row = e.target.closest('tr');
        if (!row) return;
        const phone = row.dataset.phone;
        const currentUsers = Store.getUsers();

        // ➕ إضافة أو تعديل النقاط
        if (e.target.classList.contains('btn-add-pts')) {
          const input = prompt(`أدخل عدد النقاط المراد إضافتها (أو رقم بالسالب للخصم) للعميل (${currentUsers[phone].name}):`, '10');
          if (input !== null && !isNaN(parseInt(input))) {
            const added = parseInt(input);
            currentUsers[phone].points = Math.max(0, (currentUsers[phone].points || 0) + added);
            Store.saveUsers(currentUsers);
            renderAdminDashboard();
          }
        }

        // 🗑️ حذف حساب المستخدم
        if (e.target.classList.contains('btn-del-usr')) {
          if (confirm(`هل أنت تأكد من حذف حساب (${currentUsers[phone].name}) نهائياً؟`)) {
            delete currentUsers[phone];
            Store.saveUsers(currentUsers);
            renderAdminDashboard();
          }
        }
      });
    }
  }

  // تشغيل الأداة
  renderAdminDashboard();
});

