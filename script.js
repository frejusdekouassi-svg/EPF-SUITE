// EPF SUITE - Formulaire de devis vers WhatsApp
document.addEventListener('DOMContentLoaded', function() {
  const form = document.querySelector('form');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault(); // On bloque l'envoi vers GitHub qui cause l'erreur 405

    // On récupère les valeurs du formulaire
    const nom = form.querySelector('[name="name"], [name="nom"], #name, #nom')?.value || '';
    const email = form.querySelector('[name="email"], #email')?.value || '';
    const telephone = form.querySelector('[name="phone"], [name="telephone"], #phone')?.value || '';
    const service = form.querySelector('[name="service"], #service, select')?.value || '';
    const message = form.querySelector('[name="message"], #message, textarea')?.value || '';

    // On construit le message WhatsApp
    const texte = `Bonjour EPF SUITE, je souhaite demander un devis.\n\n` +
      `Nom : ${nom}\n` +
      `Email : ${email}\n` +
      `Téléphone : ${telephone}\n` +
      `Service demandé : ${service}\n` +
      `Message : ${message}`;

    const url = `https://wa.me/2250707971022?text=${encodeURIComponent(texte)}`;

    // On ouvre WhatsApp
    window.open(url, '_blank');
  });
});
