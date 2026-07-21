// 1. بيانات العرض
const promoData = {
  id: "promo-big-deal", // معرّف الصنف للسلة
  badge: "🔥 الأكثر طلبًا",
  title: "وجبة التوفير الكبرى",
  desc: "بروستد 32 قطعة + كرسبي 20 قطعة — تكفي عزيمة كاملة، بسعر ما بتلاقيه ببلاش.",
  items: [
    "12 كولسلو + 12 مثومة",
    "6 بطاطا + 11 خبز",
    "ماتركس مشروب غازي"
  ],
  price: "35.75"
};

// 2. دالة بناء وإظهار الـ Popup تلقائياً
function initPromoModal() {
  let modalOverlay = document.getElementById('promoModal');
  if (!modalOverlay) {
    modalOverlay = document.createElement('div');
    modalOverlay.id = 'promoModal';
    modalOverlay.className = 'promo-modal-overlay';
    document.body.appendChild(modalOverlay);
  }

  // رسم الـ HTML بداخل الحاوية
  modalOverlay.innerHTML = `
    <div class="promo-modal-content">
      <button type="button" class="close-promo" onclick="closePromoModal()">&times;</button>
      <div class="ticket">
        <div class="ticket-main">
          <span class="ticket-badge">${promoData.badge}</span>
          <h3>${promoData.title}</h3>
          <p>${promoData.desc}</p>

          <ul class="ticket-list">
            ${promoData.items.map(item => `<li>${item}</li>`).join('')}
          </ul>

          <!-- 🛒 زر أضف للسلة -->
          <button type="button" 
                  class="btn add-to-cart promo-add-btn" 
                  data-id="${promoData.id}" 
                  data-price="${promoData.price}" 
                  data-type="meal">
            <span data-i18n="menu.addcart">أضف للسلة</span> — ${promoData.price} JD 
          </button>
        </div>

        <div class="ticket-stub">
          <div class="stub-label">السعر الإجمالي</div>
          <div class="stub-price">${promoData.price}</div>
          <div class="stub-label">دينار أردني</div>
        </div>
      </div>
    </div>
  `;

  // 🚀 ربط حدث الضغط على زر "أضف للسلة" لإغلاق النافذة فوراً عند الإضافة
  const addBtn = modalOverlay.querySelector('.promo-add-btn');
  if (addBtn) {
    addBtn.addEventListener('click', () => {
      // نترك وقت بسيط جداً (50 مللي ثانية) ليتفاعل سكريبت السلة الرئيسي ثم نغلق النافذة
      setTimeout(() => {
        closePromoModal();
      }, 50);
    });
  }

  // إظهار الـ Popup بعد نصف ثانية من فتح الصفحة
  setTimeout(() => {
    modalOverlay.classList.add('active');
  }, 500);

  // إغلاق النافذة عند الكبس خارج الـ Ticket
  modalOverlay.addEventListener('click', (event) => {
    if (event.target === modalOverlay) {
      closePromoModal();
    }
  });
}

// دالة الإغلاق
function closePromoModal() {
  const modalOverlay = document.getElementById('promoModal');
  if (modalOverlay) {
    modalOverlay.classList.remove('active');
  }
}

// تشغيل الـ Popup بعد تحميل الصفحة
document.addEventListener('DOMContentLoaded', initPromoModal);