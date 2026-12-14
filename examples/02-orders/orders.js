(function(root, factory) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.OrderModel = factory();
}(typeof window !== 'undefined' ? window : this, function() {
  'use strict';
  var names = ['Lin', 'Chen', 'Wang'];
  var statuses = ['待处理', '已发货', '已完成'];
  var orders = Array.from({length:12}, function(_, i) {
    return {id:'ORD-' + (1001+i), buyer:names[i%3], status:statuses[Math.floor(i/4)], amount:(i+1)*48};
  });
  function filter(query, status) {
    var needle = query.trim().toLowerCase();
    return orders.filter(function(order) {
      return (!status || order.status === status) && (order.id + ' ' + order.buyer).toLowerCase().includes(needle);
    });
  }
  function paginate(items, page) {
    var pages = Math.max(1, Math.ceil(items.length/4));
    var current = Math.max(1, Math.min(page, pages));
    return {items:items.slice((current-1)*4,current*4), page:current, pages:pages};
  }
  return {orders:orders, filter:filter, paginate:paginate};
}));
