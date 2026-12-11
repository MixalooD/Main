const installButton = document.querySelector('#install');
const installGuide = document.querySelector('#install-guide');
const guideText = document.querySelector('#install-guide-text');
const standalone = window.matchMedia('(display-mode: standalone)');
const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

let installPrompt = null;
let installed = false;

function updateInstallButton() {
  installButton.hidden = installed || standalone.matches || navigator.standalone === true;
}

function showInstallGuide() {
  if (isIOS) {
    guideText.textContent = 'Откройте страницу в Safari, нажмите «Поделиться» и выберите «На экран „Домой“».';
  } else if (/Android/.test(navigator.userAgent)) {
    guideText.textContent = 'Откройте меню браузера и выберите «Установить приложение» или «Добавить на главный экран».';
  } else {
    guideText.textContent = 'В Chrome или Edge нажмите значок установки в адресной строке, если он доступен.';
  }
  installGuide.showModal();
}

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  installPrompt = event;
  updateInstallButton();
});

window.addEventListener('appinstalled', () => {
  installed = true;
  installPrompt = null;
  updateInstallButton();
});

installButton.addEventListener('click', async () => {
  if (!installPrompt) {
    showInstallGuide();
    return;
  }

  const prompt = installPrompt;
  installPrompt = null;
  installButton.disabled = true;
  try {
    await prompt.prompt();
    const {outcome} = await prompt.userChoice;
    installed ||= outcome === 'accepted';
    updateInstallButton();
  } catch {
    showInstallGuide();
  } finally {
    installButton.disabled = false;
  }
});

standalone.addEventListener('change', updateInstallButton);
updateInstallButton();

if ('serviceWorker' in navigator && window.isSecureContext) {
  navigator.serviceWorker.register('./sw.js', {scope: './', updateViaCache: 'none'}).catch((error) => {
    console.warn('Не удалось включить офлайн-доступ.', error);
  });
}
