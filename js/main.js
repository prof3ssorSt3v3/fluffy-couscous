import Nav from './nav.js';

const log = console.log;
const warn = console.warn;

document.addEventListener('DOMContentLoaded', init);

function init() {
  const links = {
    '#': '/',
    '#home': '/home.html',
    '#products': '/products.html',
    '#services': '/services.html',
  };
  new Nav(links);
  addListeners();
  //change the initial link from "/" to "/index.html" with history.replaceState({}, null, "/index.html")
  // OR "/index.html" to "/" with history.replaceState({}, null, "/")

  // history.pushState({ id: 123 }, null, 'http://127.0.0.1:8080/products.html');
}
function addListeners() {
  document.querySelector('.mainnav').addEventListener('click', navigate);
  //history.pushState and replaceState do NOT trigger the popstate event
  window.addEventListener('popstate', handlePop);
  //listen for back button, forward button, or page refresh which change the history entry
}
function handlePop(ev) {
  log('POP', ev.target.location.href);
  ev.preventDefault();
  //ev.target - window
  //ev.target.location - Location object URL for current history entry
  const url = new URL(ev.target.location.href);

  if (url.href.endsWith('/')) {
    location.assign(location.origin);
    //reload the home page if the current url is "/" index.html
  }
  if (url.pathname.includes('index.html')) {
    url.pathname = '/home.html';
    //if we are on "index.html" then load home.html as the content
  }

  Nav.fetch(url, document.querySelector('.content'));

  Nav.replace(url);
  //fix edge cases and match the body id properly
}
function navigate(ev) {
  const link = (() => {
    return ev.target.closest('a');
    //link will be undefined or a reference the <a> that was clicked
  })();
  if (!link) return; //if not an anchor tag, exit the function
  ev.preventDefault();
  const hash = new URL(link.href).hash; //we want URL not String for .href
  // log(hash);
  // log(link.href);
  Nav.go(hash, document.querySelector('.content'));
  //the hash of where we want to go, and the place to load the content
}
