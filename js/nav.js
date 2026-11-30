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
