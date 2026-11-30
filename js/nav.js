/*
Navigation with History API

history.length - number of items in the history array
history.state - state object for the current history array entry

history.back() - move back one step in history array
history.go(-1) - move back/forward n steps in history array
history.forward() - move forward one step in history array

history.pushState(state, null, url) - add to the history array, change what is written in bar
history.replaceState(state, null, url) - replace entry in history array, change what is written in bar

window.addEventListener('hashchange', f); - the hashvalue in the location is changed
window.addEventListener('popstate', f); - the entry in the history array changes

window.addEventListener('pageshow', f);
window.addEventListener('pagehide', f);
window.addEventListener('load', f);
window.addEventListener('unload', f);
window.addEventListener('beforeunload', f);

element.addEventListener('click', f);
*/

class Nav {
  static links; // Nav.links

  constructor(links) {
    Nav.links = links;
  }
  static go(hash, parent) {
    //hash is where we want to go. parent is the element where we will load html
    const str = Nav.links[hash];
    //add error handling to see if hash is in Nav.links
    const url = new URL(str, location.origin); // http://127.0.0.1:8080/home.html
    history.pushState({}, null, url);
    //change the location bar
    //add an entry to history array
    Nav.fetch(url, parent);
    //fetch and display the html content for this url
    Nav.setCurrentPage(hash);
  }
  static setCurrentPage(hash) {
    hash = hash.replace('#', ''); //remove the hash value
    document.body.id = hash; //set the <body id="">
  }
  static async fetch(url, parent) {
    try {
      const req = new Request(url, { method: 'get' });
      const resp = await fetch(req);
      if (!resp.ok) throw new Error('Bad page request');
      //we should use our FetchError custom class here...
      const html = await resp.text(); //get the HTML as a String
      parent.innerHTML = html;
      //replacing <main> content only
    } catch (err) {
      console.warn(err.message);
    }
  }

  static replace(url) {
    history.replaceState({}, null, url);
    const hash = url.pathname.replace('/', '').replace('.html', '');
    //from url remove the "/" and the ".html" parts
    Nav.setCurrentPage(hash);
    //highlight the proper link
  }
}

export default Nav;
