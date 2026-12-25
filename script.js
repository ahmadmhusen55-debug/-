const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? '✕' : '☰';
});

mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  });
});

// تصفية أطباق قائمة الطعام حسب القسم
const filterButtons = document.querySelectorAll('.filter-btn');
const dishCards = document.querySelectorAll('.dish-card');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(item => item.classList.remove('active'));
    button.classList.add('active');

    const selected = button.dataset.filter;
    dishCards.forEach(card => {
      const shouldShow = selected === 'all' || card.dataset.category === selected;
      card.classList.toggle('hidden', !shouldShow);
    });
  });
});

// سلة طلب تجريبية تعمل داخل المتصفح فقط
const cart = [];
const cartCount = document.getElementById('cartCount');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');

function updateCart() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  cartCount.textContent = totalItems;
  cartItems.textContent = cart.length
    ? cart.map(item => `${item.name} × ${item.quantity}`).join('، ')
    : 'لم تضف أي طبق بعد.';
  cartTotal.textContent = `المجموع: ₪ ${totalPrice}`;
}

document.querySelectorAll('.add-btn').forEach(button => {
  button.addEventListener('click', () => {
    const name = button.dataset.name;
    const price = Number(button.dataset.price);
    const existing = cart.find(item => item.name === name);

    if (existing) existing.quantity += 1;
    else cart.push({ name, price, quantity: 1 });

    updateCart();
    button.innerHTML = 'تمت الإضافة <span>✓</span>';
    window.setTimeout(() => {
      button.innerHTML = 'أضف للطلب <span>＋</span>';
    }, 1000);
  });
});

document.getElementById('clearCart').addEventListener('click', () => {
  cart.length = 0;
  updateCart();
});

// نموذج تواصل تجريبي: لا يرسل بيانات إلى خادم
document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();
  const name = document.getElementById('visitorName').value.trim();
  const message = document.getElementById('visitorMessage').value.trim();
  const feedback = document.getElementById('formFeedback');

  if (!name || !message) {
    feedback.textContent = 'يرجى تعبئة الاسم والرسالة.';
    return;
  }

  feedback.textContent = `شكراً ${name}! النموذج تجريبي، ولم تُرسل البيانات إلى المطعم.`;
  event.target.reset();
});

document.getElementById('year').textContent = new Date().getFullYear();
