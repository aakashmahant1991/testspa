async function loadPage(route) {
  const content = document.getElementById('main-content');

  switch (route) {
    case 'home':
      const homeHtml = await fetch('home.html').then(res => res.text());
      content.innerHTML = homeHtml;

      // Dynamically load home.js
      const homeScript = document.createElement('script');
      homeScript.src = 'js/home.js';
      document.body.appendChild(homeScript);
      break;

    case 'users':
      const userHtml = await fetch('users.html').then(res => res.text());
      content.innerHTML = userHtml;

      // Dynamically load users.js
      const userScript = document.createElement('script');
      userScript.src = 'js/user.js';
      document.body.appendChild(userScript);
      break;

    default:
      content.innerHTML = '<p>Page not found</p>';
  }
}


function handleRouting() {
  const hash = window.location.hash.replace('#/', '');
  loadPage(hash || 'home');
}

window.addEventListener('hashchange', handleRouting);
