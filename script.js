// EPF SUITE - Quote form to WhatsApp
document.addEventListener('DOMContentLoaded', function() {
  const form = document.querySelector('form');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form values
    const name = form.querySelector('[name="name"], [name="nom"], #name, #nom')?.value || '';
    const email = form.querySelector('[name="email"], #email')?.value || '';
    const phone = form.querySelector('[name="phone"], [name="telephone"], #phone')?.value || '';
    const service = form.querySelector('[name="service"], #service, select')?.value || '';
    const message = form.querySelector('[name="message"], #message, textarea')?.value || '';

    // Build WhatsApp message in French for the client
    const text = `Bonjour EPF SUITE, je souhaite demander un devis.\n\n` +
      `Nom : ${name}\n` +
      `Email : ${email}\n` +
      `Telephone : ${phone}\n` +
      `Service demande : ${service}\n` +
      `Message : ${message}`;

    const url = `https://wa.me/2250707971022?text=${encodeURIComponent(text)}`;

    // Open WhatsApp
    window.open(url, '_blank');
  });
});
