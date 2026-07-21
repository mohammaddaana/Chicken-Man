document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. نظام التبديل بين القوائم (Tabs)
  // ==========================================
  const tabs = document.querySelectorAll('.tab-btn');
  const panels = document.querySelectorAll('.menu-panel');
  
  tabs.forEach(btn => {
    btn.addEventListener('click', () => {
      tabs.forEach(b => b.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      
      btn.classList.add('active');
      const targetPanel = document.getElementById(btn.dataset.tab);
      if (targetPanel) {
        targetPanel.classList.add('active');
      }
    });
  });

  // ==========================================
  // 2. حركة تمزيق تذكرة العرض (Promo Ticket)
  // ==========================================
  const promoTicket = document.getElementById('promoTicket');
  const promoCallBtn = document.getElementById('promoCallBtn');
  
  if (promoTicket && promoCallBtn) {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let tearing = false;
    
    promoCallBtn.addEventListener('click', function(e) {
      const dest = promoCallBtn.getAttribute('href');
      if (reduceMotion || tearing) { return; } // خروج فوراً إذا كان هناك تمزيق جاري أو تفضيل تقليل الحركة
      
      e.preventDefault();
      tearing = true;

      // توليد قصاصات الورق المتطايرة عند خط القطع
      const rect = promoTicket.getBoundingClientRect();
      const originX = rect.width - 168;
      
      for (let i = 0; i < 10; i++) {
        const scrap = document.createElement('div');
        scrap.className = 'scrap';
        const angle = Math.random() * Math.PI * 2;
        const dist = 40 + Math.random() * 60;
        
        scrap.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
        scrap.style.setProperty('--dy', Math.sin(angle) * dist + 'px');
        scrap.style.setProperty('--dr', (Math.random() * 360 - 180) + 'deg');
        scrap.style.left = originX + 'px';
        scrap.style.top = (Math.random() * rect.height) + 'px';
        scrap.style.animationDelay = (Math.random() * 0.12) + 's';
        
        promoTicket.appendChild(scrap);
      }

      // إضافة كلاس بدء حركة التمزيق
      promoTicket.classList.add('tearing');

      // الانتظار حتى تنتهي الحركة ثم الاتصال بالرقم
      setTimeout(() => { 
        window.location.href = dest; 
      }, 650);
    });
  }

  // ==========================================
  // 3. حركة ظهور العناصر عند التمرير (Reveal on Scroll)
  // ==========================================
  const revealEls = document.querySelectorAll('.reveal');
  
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { 
        if (e.isIntersecting) { 
          e.target.classList.add('in'); 
          io.unobserve(e.target); 
        } 
      });
    }, { threshold: 0.15 }); // تم تثبيت نسبة الظهور المثالية 15%
    
    revealEls.forEach(el => io.observe(el));
  } else {
    // حل بديل للمتصفحات القديمة التي لا تدعم الـ Observer
    revealEls.forEach(el => el.classList.add('in'));
  }

});


  // ==========================================
  // 4. تحميل التقييمات من ملف خارجي (Load Reviews)
  // ==========================================
fetch('mX/reviews.html')
  .then(res => {
    if (!res.ok) throw new Error('فشل تحميل الملف');
    return res.text();
  })
  .then(data => {
    document.getElementById('reviews-container').innerHTML = data;

    const wrapper = document.getElementById('ticker-wrapper');
    const track = document.getElementById('ticker-track');

    if (!track || !wrapper) return;

    // 1. مضاعفة العناصر لضمان وجود كروت كافية ملء الشاشة
    track.innerHTML += track.innerHTML;

    let speed = 1; // ⚡ سرعة الحركة (كبر الرقم لتسريع الحركة)
    let isPaused = false;

    // إيقاف الحركة عند وقوف الماوس للقراءة
    wrapper.addEventListener('mouseenter', () => isPaused = true);
    wrapper.addEventListener('mouseleave', () => isPaused = false);

    // 🚀 دالة الحركة المستمرة من اليمين إلى اليسار
    function animateTicker() {
      if (!isPaused) {
        wrapper.scrollLeft += speed; // الحركة باتجاه اليسار

        // إذا خرج أول كرت من الشاشة كلياً، انقله لآخر الشريط
        const firstCard = track.children[0];
        if (firstCard) {
          const cardWidth = firstCard.offsetWidth + 15; // العرض + gap
          if (wrapper.scrollLeft >= cardWidth) {
            wrapper.scrollLeft -= cardWidth;
            track.appendChild(firstCard); // نقله للنهاية (اليمين)
          }
        }
      }
      requestAnimationFrame(animateTicker);
    }

    // تشغيل الأنيميشن
    animateTicker();
  })
  .catch(err => console.error('خطأ في تحميل التقييمات:', err));
  // ==========================================
  // 5. التبديل داخل المنيو بين الساندويش والوجبة (Sandwich/Meal Toggle)
  // ==========================================



function updateCardPrice(radio) {
  const card = radio.closest('.menu-card');
  const priceEl = card.querySelector('.current-price');
  const typeLabel = card.querySelector('.type-label');
  const iconImg = card.querySelector('.type-sub img');
  const mainImg = card.querySelector('.menu-img img');
  const btn = card.querySelector('.add-to-cart');
  const labels = card.querySelectorAll('.option-btn');

  // عناصر العنوان والوصف
  const titleEl = card.querySelector('h4');
  const descEl = card.querySelector('p');

  // تحديث حالة الأزرار
  labels.forEach(lbl => lbl.classList.remove('active'));
  radio.parentElement.classList.add('active');

  const basePrice = parseFloat(card.dataset.basePrice);
  const mealPrice = parseFloat(card.dataset.mealPrice);

  if (radio.value === 'meal') {
    // 1. تحديث السعر والـ attributes
    priceEl.textContent = mealPrice.toFixed(2);
    btn.setAttribute('data-price', mealPrice);
    btn.setAttribute('data-type', 'meal');
    if (typeLabel) typeLabel.textContent = "وجبة";

    // 2. 📝 تغيير الاسم والوصف إلى الوجبة
    if (titleEl && card.dataset.mealName) titleEl.textContent = card.dataset.mealName;
    if (descEl && card.dataset.mealDesc) descEl.textContent = card.dataset.mealDesc;

    // 3. 🖼️ تغيير الأيقونة
    if (iconImg) iconImg.src = "images/G1.png";

  } else {
    // 1. إرجاع السعر والـ attributes
    priceEl.textContent = basePrice.toFixed(2);
    btn.setAttribute('data-price', basePrice);
    btn.setAttribute('data-type', 'sandwich');
    if (typeLabel) typeLabel.textContent = "ساندويش";

    // 2. 🥪 إرجاع الاسم والوصف إلى الساندويشة
    if (titleEl && card.dataset.sandwichName) titleEl.textContent = card.dataset.sandwichName;
    if (descEl && card.dataset.sandwichDesc) descEl.textContent = card.dataset.sandwichDesc;

    // 3. 🖼️ إرجاع الأيقونة
    if (iconImg) iconImg.src = "images/G.png";
  }
}

