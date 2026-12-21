(() => {
  const drawButton = document.getElementById('draw');
  const againButton = document.getElementById('again');
  const result = document.getElementById('result');
  const poem = document.getElementById('poem');
  const interpretation = document.getElementById('interpretation');
  let previousIndex = -1;

  function drawFortune() {
    const fortunes = (window.HAFEZ_FORTUNES || []).filter(item =>
      item && typeof item.poem === 'string' && item.poem.trim() &&
      typeof item.interpretation === 'string' && item.interpretation.trim()
    );
    if (!fortunes.length) {
      result.hidden = false;
      poem.textContent = 'متن فال در دسترس نیست.';
      interpretation.textContent = 'لطفاً فایل داده‌های فال را بررسی کنید.';
      result.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    let index = Math.floor(Math.random() * fortunes.length);
    if (fortunes.length > 1) {
      while (index === previousIndex) index = Math.floor(Math.random() * fortunes.length);
    }
    previousIndex = index;
    const selected = fortunes[index];
    poem.textContent = selected.poem;
    interpretation.textContent = selected.interpretation;
    result.hidden = false;
    requestAnimationFrame(() => {
      result.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  drawButton.addEventListener('click', drawFortune);
  againButton.addEventListener('click', drawFortune);
})();
