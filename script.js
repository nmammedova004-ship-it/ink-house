// Фильтрация по странам
document.querySelectorAll('.filters button').forEach(button => {
  button.addEventListener('click', () => {
    // Удаляем класс active у всех кнопок
    document.querySelectorAll('.filters button').forEach(btn => btn.classList.remove('active'));
    // Добавляем класс active для нажатой кнопки
    button.classList.add('active');

    const country = button.dataset.country;
    document.querySelectorAll('.product-card').forEach(card => {
      if (country === 'all' || card.dataset.country === country) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// Добавление в корзину
document.querySelectorAll('.add-to-cart').forEach(button => {
  button.addEventListener('click', () => {
    const product = button.parentElement.querySelector('h3').textContent;
    alert(`Добавлено в корзину: ${product}`);
  });
});