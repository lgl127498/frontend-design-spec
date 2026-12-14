(function () {
  'use strict';
  var model = window.OrderModel;
  var search = document.getElementById('order-search'), status = document.getElementById('order-status');
  var list = document.getElementById('order-list'), selectPage = document.getElementById('select-page');
  var page = 1, selected = new Set(), current = [];
  function selectionFeedback() {
    document.getElementById('selection-summary').textContent = '已选 ' + selected.size + ' 条（仅当前页）';
    selectPage.checked = current.length > 0 && selected.size === current.length;
    selectPage.indeterminate = selected.size > 0 && selected.size < current.length;
  }
  function render() {
    var items = model.filter(search.value, status.value), result = model.paginate(items, page);
    page = result.page; current = result.items; list.replaceChildren();
    current.forEach(function(order) {
      var row = document.createElement('article'); row.className = 'order';
      var label = document.createElement('label'); label.className = 'check';
      var checkbox = document.createElement('input'); checkbox.type = 'checkbox'; checkbox.checked = selected.has(order.id);
      checkbox.setAttribute('aria-label', '选择订单 ' + order.id);
      checkbox.addEventListener('change', function() { if(checkbox.checked) selected.add(order.id); else selected.delete(order.id); selectionFeedback(); });
      label.appendChild(checkbox); row.appendChild(label);
      [order.id, order.buyer, order.status, '¥'+order.amount.toFixed(2)].forEach(function(value, i) {
        var node = document.createElement(i === 0 ? 'strong' : 'span'); node.textContent = value; if(i===2) node.className='tag'; row.appendChild(node);
      });
      list.appendChild(row);
    });
    document.getElementById('order-summary').textContent = '共 ' + items.length + ' 条订单';
    document.getElementById('page-label').textContent = result.page + ' / ' + result.pages;
    document.getElementById('previous').disabled = page === 1;
    document.getElementById('next').disabled = page === result.pages;
    document.getElementById('order-empty').hidden = items.length > 0;
    selectPage.disabled = current.length === 0; selectionFeedback();
  }
  function reset() { page=1; selected.clear(); render(); }
  search.addEventListener('input', reset); status.addEventListener('change', reset);
  document.getElementById('clear-filters').addEventListener('click', function(){ search.value=''; status.value=''; reset(); });
  document.getElementById('previous').addEventListener('click', function(){ page-=1; selected.clear(); render(); });
  document.getElementById('next').addEventListener('click', function(){ page+=1; selected.clear(); render(); });
  selectPage.addEventListener('change', function(){ selected.clear(); if(selectPage.checked) current.forEach(function(order){ selected.add(order.id); }); render(); });
  render();
}());
