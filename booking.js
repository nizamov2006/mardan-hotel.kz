const checkin = document.querySelector('[name="checkin"]');
const checkout = document.querySelector('[name="checkout"]');
const hotelDate = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Almaty',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});
const parts = Object.fromEntries(hotelDate.formatToParts().map(({ type, value }) => [type, value]));
checkin.min = `${parts.year}-${parts.month}-${parts.day}`;

function syncCheckout() {
  const start = checkin.value || checkin.min;
  const dayAfter = new Date(`${start}T00:00:00Z`);
  dayAfter.setUTCDate(dayAfter.getUTCDate() + 1);
  checkout.min = dayAfter.toISOString().slice(0, 10);
  if (checkout.value && checkout.value < checkout.min) {
    checkout.value = checkout.min;
  }
}

checkin.addEventListener('input', syncCheckout);
syncCheckout();
