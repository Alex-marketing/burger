document.addEventListener('DOMContentLoaded', function() {
  const burger = document.getElementById('header-burger'); /* в переменную нашёл элемент бургер меню */
  const navMenu = document.getElementById('header-navMenu'); /* в переменную нашёл элемент навигационного меню */
 
  burger.addEventListener('click', function() {
    burger.classList.toggle('active'); /* для элемента бургер */
    navMenu.classList.toggle('active'); /* для элемента навигационного меню */
    button.classList.toggle('active') /* добавляет класс для кнопки */

    // Блокировка скролла при открытом меню
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
  });

  const navLinks = document.querySelectorAll('header__menu-list a');

  navLinks.forEach(link => {
      link.addEventListener('click', function() {
        burger.classList.remove('active'); /* убирает класс `active" у бургера*/
        navMenu.classList.remove('active'); /* убирает класс `active" у нав. меню*/

        document.body.style.overflow = '';
      });
    });

 // Закрытие меню при клике вне области
  document.addEventListener('click', function(e) {
    if (!navMenu.contains(e.target) && !burger.contains(e.target) && navMenu.classList.contains('active')) {
      burger.classList.remove('active'); /* убирает класс у бургера */
      navMenu.classList.remove('active'); /* убирает класс у нав. меню */
      button.classList.remove('active'); /* убирает класс у кнопки*/
      document.body.style.overflow = '';
    }
  });
});

/* смещение кнопки */
const button = document.getElementById('header__button');


