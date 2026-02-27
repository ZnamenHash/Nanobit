// Мобильное меню
function initMobileMenu() {
  const menuBtn = document.getElementById('menuBtn');
  const nav = document.getElementById('mainNav');

  // Если на странице нет кнопки или меню, выходим из функции
  if (!menuBtn || !nav) {
    return;
  }

  // Открываем и закрываем меню по клику на кнопку
  menuBtn.addEventListener('click', function () {
    nav.classList.toggle('open');
  });

  // Закрываем меню после клика по любому пункту
  const navLinks = nav.querySelectorAll('a');
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      nav.classList.remove('open');
    });
  });

  // Закрываем меню, если клик был не по меню и не по кнопке
  document.addEventListener('click', function (event) {
    const clickInsideNav = nav.contains(event.target);
    const clickOnButton = menuBtn.contains(event.target);

    if (!clickInsideNav && !clickOnButton) {
      nav.classList.remove('open');
    }
  });

  // На широком экране сбрасываем мобильное состояние
  window.addEventListener('resize', function () {
    if (window.innerWidth > 860) {
      nav.classList.remove('open');
    }
  });
}

// Подсветка активной страницы
function setActiveLink() {
  const currentPage = document.body.dataset.page;
  const links = document.querySelectorAll('.main-nav a');

  // Если по какой-то причине page не задан, ничего не делаем
  if (!currentPage) {
    return;
  }

  links.forEach(function (link) {
    const href = link.getAttribute('href');

    if (!href) {
      return;
    }

    // Простое сравнение текущей страницы и ссылки
    if (
      (currentPage === 'index' && href === 'index.html') ||
      (currentPage === 'games' && href === 'games.html') ||
      (currentPage === 'news' && href === 'news.html') ||
      (currentPage === 'team' && href === 'team.html') ||
      (currentPage === 'jobs' && href === 'jobs.html') ||
      (currentPage === 'contacts' && href === 'contacts.html')
    ) {
      link.classList.add('active');
    }
  });
}

// Фильтр игр
function initGamesFilter() {
  const select = document.getElementById('genreFilter');
  const cards = document.querySelectorAll('.game-card');

  // На других страницах фильтра нет, поэтому выходим
  if (!select || cards.length === 0) {
    return;
  }

  // При смене значения показываем только нужные карточки
  select.addEventListener('change', function () {
    const value = select.value;

    cards.forEach(function (card) {
      const genre = card.dataset.genre;

      if (value === 'all' || value === genre) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  });
}

// Простая форма обратной связи
function initContactForm() {
  const form = document.getElementById('contactForm');
  const result = document.getElementById('formResult');

  // Если формы нет на странице, выходим
  if (!form || !result) {
    return;
  }

  // Показываем сообщение вместо реальной отправки
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    result.textContent = 'Сообщение отправлено. Спасибо!';
    form.reset();
  });
}

// Запускаем все функции после загрузки страницы
initMobileMenu();
setActiveLink();
initGamesFilter();
initContactForm();
