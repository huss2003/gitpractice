const http = require('http');
const config = require('./config');
const { addOrder, listOrders, total } = require('./orders');

const server = http.createServer((req, res) => {
  if (req.url === '/orders') {
    res.setHeader('Content-Type', 'application/json');
    return res.end(JSON.stringify(listOrders().map(o => ({ id: o.id, total: total(o) }))));
  }
  res.statusCode = 404;
  res.end('not found');
});

if (require.main === module) server.listen(config.port, () => console.log('orders-api on port ' + config.port));
module.exports = { server, addOrder };
