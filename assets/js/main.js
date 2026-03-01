// ==========================================
// HealthCamp – Global JavaScript
// ==========================================

document.addEventListener('DOMContentLoaded', function () {
  console.log('HealthCamp frontend loaded – royal & aesthetic mode active.');

  // Password visibility toggle (used in login & signup)
  const toggleButtons = document.querySelectorAll('.toggle-password');
  toggleButtons.forEach(button => {
    button.addEventListener('click', function () {
      const passwordField = this.previousElementSibling;
      const type = passwordField.getAttribute('type') === 'password' ? 'text' : 'password';
      passwordField.setAttribute('type', type);
      this.textContent = type === 'password' ? 'Show' : 'Hide';
    });
  });

  // Prevent form resubmission on refresh (optional)
  if (window.history.replaceState) {
    window.history.replaceState(null, null, window.location.href);
  }

  // Mock alert for all forms (later replace with real fetch)
  const forms = document.querySelectorAll('form');
  forms.forEach(form => {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      alert('Action completed successfully! (Mock – real API coming soon)');
      // Later: window.location.href = 'dashboard.html';
    });
  });
});