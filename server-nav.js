// navigation.js
//commonjs
module.exports = (req, res, next) => {
  const path = new URL(req.url, 'http://localhost').pathname;
  console.log(`Request ${path}`);
  const pages = ['/home.html', '/products.html', '/services.html'];

  if (req.method === 'GET' && req.headers['sec-fetch-mode'] === 'navigate' && pages.includes(path)) {
    res.writeHead(302, { Location: '/index.html' });
    return res.end();
  }

  next();
};

// Run the terminal command
// npx live-server --middleware="$PWD/server-nav.js"
