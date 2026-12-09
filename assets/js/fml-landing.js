(() => {
 const button = document.getElementById('fml-copy');
 const status = document.getElementById('fml-copy-result');
 const address = document.querySelector('.fml-email dd');
 if (!button || !status || !address || !navigator.clipboard?.writeText) return;
 button.hidden = false;
 button.addEventListener('click', async () => {
   try {
     await navigator.clipboard.writeText(address.textContent.trim());
     status.textContent = 'Email address copied.';
   } catch {
     status.textContent = 'Couldn’t copy automatically. Select the email address above to copy it.';
   }
 });
})();
