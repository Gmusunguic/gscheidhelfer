(function(){
document.querySelectorAll('[data-slider]').forEach(function(slider){
var track = slider.querySelector('.svc-card__slides');
var dots  = slider.querySelectorAll('.svc-dot');
var prev  = slider.querySelector('.svc-card__arrow--prev');
var next  = slider.querySelector('.svc-card__arrow--next');
var n = dots.length, cur = 0, timer;
function go(i){
cur = (i + n) % n;
track.style.transform = 'translateX(-'+(cur*100)+'%)';
dots.forEach(function(d,j){ d.classList.toggle('active', j===cur); });
}
function start(){ timer = setInterval(function(){ go(cur+1); }, 4000); }
function stop(){ clearInterval(timer); }
if(next) next.addEventListener('click',function(e){ e.stopPropagation(); stop(); go(cur+1); start(); });
if(prev) prev.addEventListener('click',function(e){ e.stopPropagation(); stop(); go(cur-1); start(); });
dots.forEach(function(d,i){ d.addEventListener('click',function(){ stop(); go(i); start(); }); });
var tx=0;
slider.addEventListener('touchstart',function(e){ tx=e.touches[0].clientX; stop(); },{passive:true});
slider.addEventListener('touchend',function(e){ var dx=e.changedTouches[0].clientX-tx; if(Math.abs(dx)>40){ go(dx<0?cur+1:cur-1); } start(); },{passive:true});
start();
});
})();
'use strict';
const scrollProg = document.getElementById('scrollProg');
window.addEventListener('scroll', () => {
const pct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
scrollProg.style.width = pct + '%';
}, { passive: true });
const hdr = document.getElementById('hdr');
window.addEventListener('scroll', () => {
hdr.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });
(function() {
var path = window.location.pathname.split('/').pop() || 'index.html';
path = path.split('?')[0].split('#')[0] || 'index.html';
var links = document.querySelectorAll('.nav__link[data-page]');
links.forEach(function(link) {
var page = link.getAttribute('data-page');
var isActive = (path === page + '.html') || (path === '' && page === 'index') || (path === 'index.html' && page === 'index');
link.classList.toggle('active', isActive);
});
})();
(function() {
const cta = document.querySelector('.nav__cta');
if (!cta) return;
cta.addEventListener('click', function(e) {
const rect = cta.getBoundingClientRect();
const size = Math.max(rect.width, rect.height);
const x = e.clientX - rect.left - size / 2;
const y = e.clientY - rect.top  - size / 2;
const ripple = document.createElement('span');
ripple.className = 'nav-ripple';
ripple.style.cssText = `width:${size}px;height:${size}px;left:${x}px;top:${y}px;position:absolute;`;
cta.appendChild(ripple);
ripple.addEventListener('animationend', () => ripple.remove());
});
})();
const revealEls = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver((entries) => {
entries.forEach(e => {
if (e.isIntersecting) { e.target.classList.add('in'); revealObs.unobserve(e.target); }
});
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
revealEls.forEach(el => revealObs.observe(el));
const btt = document.getElementById('btt');
window.addEventListener('scroll', () => {
btt.classList.toggle('visible', window.scrollY > 500);
}, { passive: true });
btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
document.querySelectorAll('.faq__q').forEach(btn => {
btn.addEventListener('click', () => {
const item = btn.closest('.faq__item');
const answer = item.querySelector('.faq__a');
const isOpen = btn.classList.contains('open');
document.querySelectorAll('.faq__q.open').forEach(b => {
b.classList.remove('open');
b.setAttribute('aria-expanded', false);
b.closest('.faq__item').querySelector('.faq__a').classList.remove('open');
});
if (!isOpen) {
btn.classList.add('open');
btn.setAttribute('aria-expanded', true);
answer.classList.add('open');
}
});
});
let currentStep = 1;
function msfGo(step) {
document.querySelectorAll('.msf__panel').forEach(p => p.classList.remove('active'));
document.getElementById('msfStep' + step).classList.add('active');
for (let i = 1; i <= 3; i++) {
const dot = document.getElementById('dot' + i);
dot.classList.remove('active', 'done');
if (i < step) { dot.classList.add('done'); dot.innerHTML = '✓'; }
else if (i === step) { dot.classList.add('active'); dot.innerHTML = i; }
else { dot.innerHTML = i; }
}
for (let i = 1; i <= 2; i++) {
const line = document.getElementById('line' + i);
line.classList.toggle('done', i < step);
}
currentStep = step;
}
function msfNext(step) {
if (currentStep === 1) {
const fn = document.getElementById('msf-fn').value.trim();
const ln = document.getElementById('msf-ln').value.trim();
document.getElementById('err-fn').textContent = fn ? '' : 'Vorname ist erforderlich.';
document.getElementById('err-ln').textContent = ln ? '' : 'Nachname ist erforderlich.';
if (!fn || !ln) return;
}
if (currentStep === 2) {
const ph = document.getElementById('msf-ph').value.trim();
const svc = document.getElementById('msf-svc').value;
document.getElementById('err-ph').textContent = ph ? '' : 'Telefonnummer ist erforderlich.';
document.getElementById('err-svc').textContent = svc ? '' : 'Bitte wählen Sie eine Leistung aus.';
if (!ph || !svc) return;
}
msfGo(step);
}
function msfBack(step) { msfGo(step); }
function msfSubmit() {
const pp = document.getElementById('msf-pp').checked;
document.getElementById('err-pp').textContent = pp ? '' : 'Bitte stimmen Sie der Datenschutzerklärung zu.';
if (!pp) return;
const fn  = document.getElementById('msf-fn').value.trim();
const ln  = document.getElementById('msf-ln').value.trim();
const ph  = document.getElementById('msf-ph').value.trim();
const svc = document.getElementById('msf-svc').value;
const em  = document.getElementById('msf-em').value.trim();
const msg = document.getElementById('msf-msg').value.trim();
const btn = document.getElementById('msfSubmit');
btn.disabled = true;
btn.textContent = 'Wird gesendet…';
const body = new URLSearchParams({
form_type : 'consultation',
firstName : fn,
lastName  : ln,
phone     : ph,
service   : svc,
email     : em,
message   : msg
});
fetch('send_mail.php', {
method  : 'POST',
headers : { 'Content-Type': 'application/x-www-form-urlencoded' },
body    : body.toString()
})
.then(function(res) { return res.json(); })
.then(function(data) {
if (data.success) {
document.getElementById('msfProgress').style.display = 'none';
document.getElementById('msfStep3').style.display    = 'none';
const success = document.getElementById('formSuccess');
success.querySelector('.form-success__title').textContent = 'Vielen Dank für Ihre Anfrage!';
success.querySelector('.form-success__sub').textContent   = 'Wir melden uns innerhalb eines Werktages.';
success.style.display = 'block';
setTimeout(function() {
success.style.display = 'none';
document.getElementById('msfProgress').style.display = '';
msfGo(1);
document.getElementById('msf-fn').value = '';
document.getElementById('msf-ln').value = '';
document.getElementById('msf-ph').value = '';
document.getElementById('msf-svc').value = '';
document.getElementById('msf-em').value = '';
document.getElementById('msf-msg').value = '';
document.getElementById('msf-pp').checked = false;
document.querySelectorAll('.ferr').forEach(function(e){ e.textContent=''; });
var sb = document.getElementById('msfSubmit');
if (sb) { sb.disabled = false; sb.textContent = 'Anfrage senden'; }
}, 6000);
} else {
btn.disabled = false;
btn.textContent = 'Anfrage senden';
alert('Es ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut oder rufen Sie uns an.');
}
})
.catch(function() {
btn.disabled = false;
btn.textContent = 'Anfrage senden';
alert('Netzwerkfehler. Bitte prüfen Sie Ihre Verbindung und versuchen Sie es erneut.');
});
}
const cookieBanner = document.getElementById('cookieBanner');
function loadGA(){
if(document.getElementById('ga-script')) return;
var s=document.createElement('script');
s.id='ga-script';
s.async=true;
s.src='https://www.googletagmanager.com/gtag/js?id=G-9SNNLPF2PH';
document.head.appendChild(s);
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
window.gtag=gtag;
gtag('js',new Date());
gtag('config','G-9SNNLPF2PH',{anonymize_ip:true});
}
var consent=localStorage.getItem('cookieConsent');
if(consent==='accepted'){loadGA();}
if(!consent && cookieBanner){
setTimeout(() => cookieBanner.classList.add('visible'), 1500);
}
var cookieAcceptBtn = document.getElementById('cookieAccept');
var cookieDeclineBtn = document.getElementById('cookieDecline');
if (cookieAcceptBtn) cookieAcceptBtn.addEventListener('click', () => {
localStorage.setItem('cookieConsent', 'accepted');
if (cookieBanner) cookieBanner.classList.remove('visible');
loadGA();
});
if (cookieDeclineBtn) cookieDeclineBtn.addEventListener('click', () => {
localStorage.setItem('cookieConsent', 'declined');
if (cookieBanner) cookieBanner.classList.remove('visible');
});
const exitOverlay = document.getElementById('exitOverlay');
let exitShown = false;
if (exitOverlay) {
document.addEventListener('mouseleave', (e) => {
if (!exitShown && e.clientY < 60 && !localStorage.getItem('exitShown')) {
exitOverlay.classList.add('show');
exitOverlay.setAttribute('aria-hidden', 'false');
exitShown = true;
}
});
function closeExit() {
exitOverlay.classList.remove('show');
exitOverlay.setAttribute('aria-hidden', 'true');
localStorage.setItem('exitShown', '1');
}
var exitCloseBtn = document.getElementById('exitClose');
var exitDismissBtn = document.getElementById('exitDismiss');
var exitCtaBtn = document.getElementById('exitCta');
if(exitCloseBtn) exitCloseBtn.addEventListener('click', closeExit);
if(exitDismissBtn) exitDismissBtn.addEventListener('click', closeExit);
if(exitCtaBtn) exitCtaBtn.addEventListener('click', closeExit);
exitOverlay.addEventListener('click', (e) => { if (e.target === exitOverlay) closeExit(); });
}
const mobileCta = document.getElementById('mobileCta');
if (mobileCta) {
window.addEventListener('scroll', () => {
if (window.innerWidth > 768) { mobileCta.style.display = 'none'; return; }
mobileCta.style.display = window.scrollY > 300 ? 'flex' : 'none';
}, { passive: true });
}
(function () {
'use strict';
const track    = document.getElementById('testiTrack');
if (!track) return;
const slides   = Array.from(track.querySelectorAll('.testi-slide'));
const dots     = Array.from(document.querySelectorAll('.testi-dot'));
const btnPrev  = document.getElementById('testiPrev');
const btnNext  = document.getElementById('testiNext');
const wrapper  = document.getElementById('testiSlider');
const TOTAL    = slides.length;
let current    = 1; 
let autoTimer  = null;
let isAnimating = false;
function visibleCount() {
return window.innerWidth <= 600 ? 1 :
window.innerWidth <= 900 ? 1 : 3;
}
function getSlideWidth() {
return track.parentElement.offsetWidth / visibleCount();
}
function goTo(index, animate = true) {
if (isAnimating) return;
isAnimating = true;
if (index < 0) index = TOTAL - 1;
if (index >= TOTAL) index = 0;
current = index;
const sw = getSlideWidth();
const vc = visibleCount();
let offset = -(current * sw) + ((vc - 1) / 2) * sw;
const maxOffset = 0;
const minOffset = -(TOTAL - vc) * sw;
offset = Math.max(minOffset, Math.min(maxOffset, offset));
if (!animate) track.style.transition = 'none';
else track.style.transition = 'transform 0.65s cubic-bezier(0.4, 0, 0.2, 1)';
track.style.transform = `translateX(${offset}px)`;
slides.forEach((s, i) => {
s.classList.toggle('is-active', i === current);
});
dots.forEach((d, i) => {
d.classList.toggle('is-active', i === current);
});
setTimeout(() => { isAnimating = false; }, 680);
}
function startAuto() {
stopAuto();
autoTimer = setInterval(() => goTo(current + 1), 4500);
}
function stopAuto() {
clearInterval(autoTimer);
}
goTo(1, false);
requestAnimationFrame(() => {
track.style.transition = '';
startAuto();
});
btnPrev.addEventListener('click', () => { stopAuto(); goTo(current - 1); startAuto(); });
btnNext.addEventListener('click', () => { stopAuto(); goTo(current + 1); startAuto(); });
dots.forEach(dot => {
dot.addEventListener('click', () => {
stopAuto();
goTo(parseInt(dot.dataset.index, 10));
startAuto();
});
});
wrapper.addEventListener('mouseenter', stopAuto);
wrapper.addEventListener('mouseleave', startAuto);
wrapper.addEventListener('keydown', e => {
if (e.key === 'ArrowLeft')  { stopAuto(); goTo(current - 1); startAuto(); }
if (e.key === 'ArrowRight') { stopAuto(); goTo(current + 1); startAuto(); }
});
let touchStartX = 0;
let touchStartY = 0;
wrapper.addEventListener('touchstart', e => {
touchStartX = e.touches[0].clientX;
touchStartY = e.touches[0].clientY;
}, { passive: true });
wrapper.addEventListener('touchend', e => {
const dx = e.changedTouches[0].clientX - touchStartX;
const dy = e.changedTouches[0].clientY - touchStartY;
if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 40) {
stopAuto();
goTo(dx < 0 ? current + 1 : current - 1);
startAuto();
}
}, { passive: true });
let resizeTimer;
window.addEventListener('resize', () => {
clearTimeout(resizeTimer);
resizeTimer = setTimeout(() => goTo(current, false), 120);
}, { passive: true });
})();
(function () {
'use strict';
var overlay   = document.getElementById('bkOverlay');
var closeBtn  = document.getElementById('bkClose');
var submitBtn = document.getElementById('bkSubmit');
var bkModalHeader = document.querySelector('.bk-modal__header');
if (!overlay || !closeBtn || !submitBtn || !bkModalHeader) return;
var bkOrigHeader = bkModalHeader.innerHTML;
var fpReady   = false;
var fpScript = document.createElement('script');
fpScript.src = 'https://cdnjs.cloudflare.com/ajax/libs/flatpickr/4.6.13/flatpickr.min.js';
fpScript.onload = function () { fpReady = true; initDatePicker(); };
document.head.appendChild(fpScript);
function initDatePicker() {
var today = new Date();
today.setHours(0, 0, 0, 0);
function nextValidDate(from) {
var d = new Date(from);
for (var i = 0; i < 14; i++) {
if (d.getDay() === 0 || d.getDay() === 3) return d;
d.setDate(d.getDate() + 1);
}
return null;
}
var firstValid = nextValidDate(today);
var defaultDate = firstValid || today;
flatpickr('#bk-date', {
minDate: today,
defaultDate: defaultDate,
enable: [function (date) { return date.getDay() === 0 || date.getDay() === 3; }],
dateFormat: 'D, d M Y',
disableMobile: false,
onReady: function(_sel, _str, fp) {
if (firstValid) {
fp.jumpToDate(firstValid);
}
fp.clear();
}
});
}
function openModal() {
overlay.removeAttribute('aria-hidden');
overlay.classList.add('show');
document.body.style.overflow = 'hidden';
if (fpReady) { initDatePicker(); }
setTimeout(function () {
var f = document.getElementById('bk-name'); if (f) f.focus();
}, 300);
}
function closeModal() {
overlay.classList.remove('show');
overlay.setAttribute('aria-hidden', 'true');
document.body.style.overflow = '';
setTimeout(function() {
document.querySelector('.bk-modal__header').innerHTML = bkOrigHeader;
document.querySelectorAll('.bk-field, .bk-field--privacy').forEach(function(f){ f.style.display=''; });
submitBtn.style.display = '';
submitBtn.disabled = false;
submitBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 7l10 6.5L22 7"/></svg>Buchungsanfrage senden';
document.getElementById('bk-name').value = '';
document.getElementById('telefon').value = '';
document.getElementById('bk-email').value = '';
document.getElementById('bk-svc').value = '';
document.getElementById('bk-date').value = '';
document.getElementById('bk-time').value = '';
document.getElementById('bk-privacy').checked = false;
document.querySelectorAll('.bk-field__err').forEach(function(e){ e.classList.remove('show'); });
document.querySelectorAll('.bk-field input, .bk-field select').forEach(function(f){ f.classList.remove('bk-error'); });
}, 400);
}
closeBtn.addEventListener('click', closeModal);
overlay.addEventListener('click', function (e) { if (e.target === overlay) closeModal(); });
document.addEventListener('keydown', function (e) {
if (e.key === 'Escape' && overlay.classList.contains('show')) closeModal();
});
submitBtn.addEventListener('click', function () {
var name  = document.getElementById('bk-name');
var tel   = document.getElementById('telefon');
var email = document.getElementById('bk-email');
var svc   = document.getElementById('bk-svc');
var date  = document.getElementById('bk-date');
var time  = document.getElementById('bk-time');
var priv  = document.getElementById('bk-privacy');
var nameErr = document.getElementById('bk-name-err');
var telErr  = document.getElementById('bk-tel-err');
var emailErr = document.getElementById('bk-email-err');
var svcErr  = document.getElementById('bk-svc-err');
var dateErr = document.getElementById('bk-date-err');
var timeErr = document.getElementById('bk-time-err');
var privErr = document.getElementById('bk-privacy-err');
var valid = true;
function setErr(field, errEl, hasErr) {
if (hasErr) { field.classList.add('bk-error'); errEl.classList.add('show'); valid = false; }
else { field.classList.remove('bk-error'); errEl.classList.remove('show'); }
}
setErr(name, nameErr, !name.value.trim());
setErr(tel,  telErr,  !tel.value.trim());
setErr(email, emailErr, !email.value.trim() || !/\S+@\S+\.\S+/.test(email.value.trim()));
setErr(svc,  svcErr,  !svc.value);
setErr(date, dateErr, !date.value.trim());
setErr(time, timeErr, !time.value);
setErr(priv, privErr, !priv.checked);
if (!valid) return;
submitBtn.disabled = true;
submitBtn.textContent = 'Wird gesendet…';
var body = new URLSearchParams({
form_type  : 'booking',
bk_name    : name.value.trim(),
bk_telefon : tel.value.trim(),
bk_email   : email.value.trim(),
bk_service : svc.value,
bk_date    : date.value,
bk_time    : time.value,
privacy    : priv.checked ? '1' : ''
});
fetch('send_mail.php', {
method  : 'POST',
headers : { 'Content-Type': 'application/x-www-form-urlencoded' },
body    : body.toString()
})
.then(function(res) { return res.json(); })
.then(function(data) {
if (data.success) {
document.querySelector('.bk-modal__header').innerHTML =
'<div style="text-align:center;padding:20px 0">' +
'<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--green)" stroke-width="2.5" stroke-linecap="round"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>' +
'<h2 style="margin:12px 0 6px;font-size:1.3rem">Vielen Dank für Ihre Anfrage!</h2>' +
'<p style="color:var(--txt2);font-size:.9rem">Wir melden uns innerhalb eines Werktages.</p>' +
'</div>';
document.querySelectorAll('.bk-field, .bk-field--privacy').forEach(function(f){ f.style.display='none'; });
submitBtn.style.display = 'none';
setTimeout(closeModal, 6000);
} else {
submitBtn.disabled = false;
submitBtn.textContent = 'Buchungsanfrage senden';
alert('Es ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut oder rufen Sie uns an.');
}
})
.catch(function() {
submitBtn.disabled = false;
submitBtn.textContent = 'Buchungsanfrage senden';
alert('Netzwerkfehler. Bitte prüfen Sie Ihre Verbindung und versuchen Sie es erneut.');
});
});
document.addEventListener('click', function (e) {
var el = e.target.closest('a[href="kontakt.html"], .nav__cta');
if (!el) return;
var text = (el.textContent || '').trim().toLowerCase();
if (
text.indexOf('book') !== -1 ||
text.indexOf('consultation') !== -1 ||
text.indexOf('beratung') !== -1 ||
el.classList.contains('nav__cta')
) {
e.preventDefault();
openModal();
}
});
/* Auto-open appointment modal when URL contains #book (used for cross-page CTAs) */
(function autoOpenFromHash(){
if ((window.location.hash || '').toLowerCase() === '#book') {
setTimeout(openModal, 250);
}
})();
})();
/* Cross-page CTA bridge: on pages WITHOUT the booking modal, make every
   "Beratung starten" / nav CTA navigate to kontakt.html#book so the
   APPOINTMENT form (bkOverlay) opens — not the on-page consultation form. */
(function(){
if (document.getElementById('bkOverlay')) return;
document.addEventListener('click', function(e){
var el = e.target.closest('a[href="kontakt.html"], .nav__cta, .mnav-cta');
if (!el) return;
var text = (el.textContent || '').trim().toLowerCase();
var isCta = el.classList.contains('nav__cta') || el.classList.contains('mnav-cta');
if (isCta ||
    text.indexOf('beratung') !== -1 ||
    text.indexOf('book') !== -1 ||
    text.indexOf('consultation') !== -1) {
  e.preventDefault();
  window.location.href = 'kontakt.html#book';
}
});
})();
(function () {
var toggle = document.getElementById('bkPrivacyToggle');
var panel  = document.getElementById('bkPrivacyPanel');
if (!toggle || !panel) return;
toggle.addEventListener('click', function (e) {
e.preventDefault();
var isOpen = panel.classList.contains('active');
panel.classList.toggle('active', !isOpen);
toggle.setAttribute('aria-expanded', String(!isOpen));
});
})();
(function(){
var overlay = document.getElementById('mnav-overlay');
var drawer  = document.getElementById('mnav-drawer');
var burger  = document.getElementById('burger');
var closeBtn= document.getElementById('mnavClose');
var leistBtn= document.getElementById('mnavLeistBtn');
var leistSub= document.getElementById('mnavLeistSub');
if(!overlay||!drawer||!burger) return;
function openDrawer(){
overlay.classList.add('open');
requestAnimationFrame(function(){
overlay.classList.add('visible');
drawer.classList.add('open');
});
drawer.setAttribute('aria-hidden','false');
overlay.setAttribute('aria-hidden','false');
document.body.style.overflow='hidden';
burger.classList.add('open');
burger.setAttribute('aria-expanded','true');
}
function closeDrawer(){
overlay.classList.remove('visible');
drawer.classList.remove('open');
drawer.setAttribute('aria-hidden','true');
overlay.setAttribute('aria-hidden','true');
document.body.style.overflow='';
burger.classList.remove('open');
burger.setAttribute('aria-expanded','false');
setTimeout(function(){ overlay.classList.remove('open'); },360);
}
burger.addEventListener('click',function(){
drawer.classList.contains('open') ? closeDrawer() : openDrawer();
});
closeBtn.addEventListener('click',closeDrawer);
overlay.addEventListener('click',closeDrawer);
if(leistBtn&&leistSub){leistBtn.addEventListener('click',function(){
var open=leistBtn.classList.toggle('open');
leistSub.classList.toggle('open',open);
leistBtn.setAttribute('aria-expanded',open);
});}
drawer.querySelectorAll('a').forEach(function(a){
a.addEventListener('click',closeDrawer);
});
document.addEventListener('keydown',function(e){
if(e.key==='Escape'&&drawer.classList.contains('open')) closeDrawer();
});
var page=(location.pathname.split('/').pop()||'index.html').replace('.html','')||'index';
drawer.querySelectorAll('[data-mnav-page]').forEach(function(el){
if(el.getAttribute('data-mnav-page')===page) el.classList.add('active');
});
})();
(function(){
var mnavCta = document.querySelector('#mnav-drawer .mnav-cta');
var overlay = document.getElementById('bkOverlay');
if(!mnavCta||!overlay) return;
mnavCta.addEventListener('click', function(e){
e.preventDefault();
var drawer = document.getElementById('mnav-drawer');
var mOverlay = document.getElementById('mnav-overlay');
if(drawer){ drawer.classList.remove('open'); drawer.setAttribute('aria-hidden','true'); }
if(mOverlay){ mOverlay.classList.remove('visible'); setTimeout(function(){ mOverlay.classList.remove('open'); },360); }
document.body.style.overflow='';
setTimeout(function(){
overlay.removeAttribute('aria-hidden');
overlay.classList.add('show');
document.body.style.overflow='hidden';
}, 100);
});
})();
(function() {
function animateCounter(el) {
var text = el.textContent.trim();
var match = text.match(/^(\d+)/);
if (!match) return;
var target = parseInt(match[1], 10);
var suffix = text.replace(/^\d+/, '');
var duration = 1800;
var start = performance.now();
el.setAttribute('data-count', target);
function tick(now) {
var elapsed = now - start;
var progress = Math.min(elapsed / duration, 1);
var eased = 1 - Math.pow(1 - progress, 3);
var current = Math.round(target * eased);
el.textContent = current + suffix;
if (progress < 1) requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
}
var statNums = document.querySelectorAll('.hero__stat-num');
if (statNums.length) {
var counterObs = new IntersectionObserver(function(entries) {
entries.forEach(function(entry) {
if (entry.isIntersecting) {
animateCounter(entry.target);
counterObs.unobserve(entry.target);
}
});
}, { threshold: 0.5 });
statNums.forEach(function(el) { counterObs.observe(el); });
}
})();
(function() {
var ticking = false;
var lastScrollY = 0;
var prog = document.getElementById('scrollProg');
var hdr = document.getElementById('hdr');
var btt = document.getElementById('btt');
var mobileCta = document.getElementById('mobileCta');
function onScroll() {
lastScrollY = window.scrollY;
if (!ticking) {
requestAnimationFrame(function() {
var maxScroll = document.body.scrollHeight - window.innerHeight;
if (prog && maxScroll > 0) {
prog.style.width = ((lastScrollY / maxScroll) * 100) + '%';
}
if (hdr) hdr.classList.toggle('scrolled', lastScrollY > 40);
if (btt) btt.classList.toggle('visible', lastScrollY > 500);
if (mobileCta) mobileCta.style.display = (window.innerWidth <= 768 && lastScrollY > 300) ? 'flex' : 'none';
ticking = false;
});
ticking = true;
}
}
window.addEventListener('scroll', onScroll, { passive: true });
})();
document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
anchor.addEventListener('click', function(e) {
var targetId = this.getAttribute('href');
if (targetId === '#' || targetId === '#main') return;
var target = document.querySelector(targetId);
if (target) {
e.preventDefault();
target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
});
});
(function() {
if ('loading' in HTMLImageElement.prototype) return; 
var lazyImages = document.querySelectorAll('img[loading="lazy"]');
var imageObs = new IntersectionObserver(function(entries) {
entries.forEach(function(entry) {
if (entry.isIntersecting) {
var img = entry.target;
if (img.dataset.src) { img.src = img.dataset.src; }
imageObs.unobserve(img);
}
});
}, { rootMargin: '200px' });
lazyImages.forEach(function(img) { imageObs.observe(img); });
})();
document.querySelectorAll('.svc-card[tabindex]').forEach(function(card) {
card.addEventListener('keydown', function(e) {
if (e.key === 'Enter' || e.key === ' ') {
e.preventDefault();
var link = card.querySelector('a');
if (link) link.click();
}
});
});
(function() {
var heroMedia = document.querySelector('.hero__media img');
if (!heroMedia || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
var lastKnownY = 0;
var parallaxTicking = false;
window.addEventListener('scroll', function() {
lastKnownY = window.scrollY;
if (!parallaxTicking) {
requestAnimationFrame(function() {
if (lastKnownY < window.innerHeight) {
heroMedia.style.transform = 'scale(1.02) translateY(' + (lastKnownY * 0.08) + 'px)';
}
parallaxTicking = false;
});
parallaxTicking = true;
}
}, { passive: true });
})();