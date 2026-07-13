const intro = document.getElementById('intro');
const envelope = document.getElementById('openInvitation');
const main = document.getElementById('mainContent');

envelope.addEventListener('click', () => {
  if (envelope.classList.contains('is-open')) return;
  envelope.classList.add('is-open');
  setTimeout(() => {
    intro.classList.add('opened');
    main.classList.add('visible');
    main.setAttribute('aria-hidden', 'false');
    document.body.classList.remove('locked');
    document.getElementById('home').scrollIntoView();
  }, 1450);
});

document.querySelectorAll('[data-scroll]').forEach(control => {
  control.addEventListener('click', () => {
    const target = document.querySelector(control.dataset.scroll);
    target?.scrollIntoView({ behavior: 'smooth' });
  });
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('in-view');
  });
}, { threshold: 0.14 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    const image = item.querySelector('img');
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightbox.showModal();
  });
});
document.getElementById('closeLightbox').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });

document.getElementById('calendarButton').addEventListener('click', () => {
  const ics = `BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//EverAfter//Arabic Wedding Invitation//AR\nBEGIN:VEVENT\nUID:ahmad-sara-20260918@everafter\nDTSTAMP:20260713T120000Z\nDTSTART:20260918T140000Z\nDTEND:20260918T200000Z\nSUMMARY:زفاف أحمد وسارة\nLOCATION:عمّان، الأردن\nDESCRIPTION:يسعدنا حضوركم ومشاركتنا الاحتفال بزفاف أحمد وسارة.\nEND:VEVENT\nEND:VCALENDAR`;
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'زفاف-أحمد-وسارة.ics';
  anchor.click();
  URL.revokeObjectURL(url);
});

document.getElementById('rsvpForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const status = document.getElementById('formStatus');
  const message = [
    `تأكيد حضور حفل الزفاف`,
    `الاسم: ${data.get('name')}`,
    `عدد الضيوف: ${data.get('guests')}`,
    `الرد: ${data.get('attendance')}`,
    `الرسالة: ${data.get('message') || 'لا توجد رسالة'}`
  ].join('\n');
  status.textContent = 'جارٍ فتح واتساب لإرسال تأكيد الحضور…';
  window.open(`https://wa.me/962797633968?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
  setTimeout(() => { status.textContent = 'شكرًا لكم — أصبح تأكيد الحضور جاهزًا للإرسال.'; }, 600);
});
