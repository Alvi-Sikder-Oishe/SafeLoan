// This script only switches screens and shows sample results.
// There is no backend, database, payment or AI code here.

// Top tabs: Member app / Basic phone / NGO dashboard
document.querySelectorAll('.tab').forEach(function (tab) {
  tab.addEventListener('click', function () {
    document.querySelectorAll('.tab').forEach(function (t) { t.classList.remove('active'); });
    document.querySelectorAll('.view').forEach(function (v) { v.classList.remove('active'); });
    tab.classList.add('active');
    document.getElementById(tab.dataset.view).classList.add('active');
  });
});

// Phone screens
var screens = document.querySelectorAll('.pscreen');
var steps = document.querySelectorAll('.flow li');
var current = 0;

function show(i) {
  screens[current].classList.remove('active');
  current = i;
  screens[current].classList.add('active');
  steps.forEach(function (s, n) { s.classList.toggle('on', n === i); });
  document.querySelector('.screen').scrollTop = 0;
}
show(0);

document.querySelectorAll('[data-next]').forEach(function (b) {
  b.addEventListener('click', function () { show(Math.min(current + 1, screens.length - 1)); });
});
document.querySelectorAll('[data-go-first]').forEach(function (b) {
  b.addEventListener('click', function () { show(0); });
});
steps.forEach(function (s) {
  s.addEventListener('click', function () { show(Number(s.dataset.go)); });
});

// Toggle buttons inside a row (goal type, amount, reminder)
document.querySelectorAll('.choice-row, .amounts').forEach(function (row) {
  row.querySelectorAll('.choice, .amt').forEach(function (b) {
    b.addEventListener('click', function () {
      row.querySelectorAll('.choice, .amt').forEach(function (x) { x.classList.remove('active'); });
      b.classList.add('active');
    });
  });
});

// Mock payment: shows that only a confirmed payment counts
var modal = document.getElementById('paymodal');
var result = document.getElementById('payresult');
document.querySelectorAll('[data-pay]').forEach(function (b) {
  b.addEventListener('click', function () {
    modal.classList.remove('hidden');
    result.classList.add('hidden');
  });
});
document.getElementById('payok').addEventListener('click', function () {
  modal.classList.add('hidden');
  result.className = 'result good';
  result.textContent = '✓ Payment confirmed (sample TrxID BK7Q2). Tk 20 added. Streak is now 13 days!';
});
document.getElementById('paycancel').addEventListener('click', function () {
  modal.classList.add('hidden');
  result.className = 'result bad';
  result.textContent = 'Payment cancelled. Nothing was recorded and your reminder stays on.';
});

// Loan apply
document.getElementById('applybtn').addEventListener('click', function () {
  document.getElementById('applied').classList.remove('hidden');
});

// NGO dashboard approve buttons
document.querySelectorAll('[data-approve]').forEach(function (b) {
  b.addEventListener('click', function () {
    b.textContent = 'Approved ✓';
    b.classList.add('done');
  });
});
