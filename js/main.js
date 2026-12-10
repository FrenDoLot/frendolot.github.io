const statusMessage = document.querySelector('#copy-status');

if (statusMessage && navigator.clipboard) {
  document.querySelectorAll('[data-copy]').forEach((button) => {
    button.hidden = false;

    button.addEventListener('click', async () => {
      const query = button.closest('.query').querySelector('code').textContent;
      try {
        await navigator.clipboard.writeText(query);
        statusMessage.textContent = 'Запрос скопирован.';
      } catch {
        statusMessage.textContent = 'Выделите и скопируйте запрос вручную.';
      }
    });
  });
}
