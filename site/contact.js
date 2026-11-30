const form = document.getElementById('service-enquiry');
const requestedService = new URLSearchParams(window.location.search).get('service');
const servicePicker = form.elements.serviceType;
if (Array.from(servicePicker.options).some(option => option.value === requestedService)) {
  servicePicker.value = requestedService;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = new FormData(form);
  const name = fields.get('customerName').trim();
  const phone = fields.get('customerPhone').trim();
  const details = fields.get('serviceMessage').trim();
  const nameInput = form.elements.customerName;
  const phoneInput = form.elements.customerPhone;

  nameInput.setCustomValidity(name ? '' : 'Enter your name.');
  const phoneDigits = phone.replace(/\D/g, '').length;
  phoneInput.setCustomValidity(/^\+?[\d ()-]+$/.test(phone) && phoneDigits >= 10 && phoneDigits <= 15
    ? '' : 'Enter a phone number with 10 to 15 digits.');
  if (!form.reportValidity()) return;

  const message = [
    'Hello, I would like to request a water purifier service visit.',
    'Name: ' + name,
    'Phone: ' + phone,
    'Service: ' + fields.get('serviceType'),
    details && 'Details: ' + details,
  ].filter(Boolean).join('\n');
  window.location.assign('https://wa.me/917978069695?text=' + encodeURIComponent(message));
});

for (const input of [form.elements.customerName, form.elements.customerPhone]) {
  input.addEventListener('input', () => input.setCustomValidity(''));
}
