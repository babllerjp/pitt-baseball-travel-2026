(function(){
  function keyFor(rowKey, field){ return 'upj:chk:'+rowKey+':'+field; }
  function load(key){ try { return localStorage.getItem(key) === '1'; } catch(e){ return false; } }
  function save(key, val){ try { localStorage.setItem(key, val ? '1' : '0'); } catch(e){} }

  document.addEventListener('change', function(e){
    var el = e.target;
    if (el && el.matches('input[type=checkbox][data-field]')){
      var key = el.getAttribute('data-key');
      var field = el.getAttribute('data-field');
      save(keyFor(key, field), el.checked);
    }
  });

  document.addEventListener('DOMContentLoaded', function(){
    document.querySelectorAll('input[type=checkbox][data-field]').forEach(function(cb){
      var k = keyFor(cb.getAttribute('data-key'), cb.getAttribute('data-field'));
      cb.checked = load(k);
    });
  });
})();
