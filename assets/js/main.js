/* Mực Xưa – menu di động, lọc sách, biểu mẫu đặt sách */
(function () {
  // Menu di động
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var open = header.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  document.querySelectorAll('.sub-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var li = btn.parentElement;
      var open = li.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });

  // Lọc sách trong trang Tủ sách
  var input = document.getElementById('loc-sach');
  if (input) {
    var cards = document.querySelectorAll('#ds-sach .book-card');
    var out = document.getElementById('ket-qua');
    var norm = function (s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd'); };
    input.addEventListener('input', function () {
      var q = norm(input.value.trim()), n = 0;
      cards.forEach(function (c) {
        var hit = !q || norm(c.dataset.search).indexOf(q) !== -1;
        c.hidden = !hit; if (hit) n++;
      });
      out.textContent = q ? ('Tìm thấy ' + n + ' đầu sách.') : '';
    });
  }

  // Biểu mẫu đặt sách
  var form = document.getElementById('form-dat-sach');
  if (form) {
    var params = new URLSearchParams(location.search);
    var pre = params.get('sach');
    var sel = form.querySelector('#sach');
    if (pre && sel.querySelector('option[value="' + pre + '"]')) sel.value = pre;
    var status = document.getElementById('form-status');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      status.className = 'form-status';
      if (form.dataset.configured !== '1') {
        status.className = 'form-status ok';
        status.textContent = 'Chế độ demo: biểu mẫu hợp lệ nhưng chưa kết nối dịch vụ nhận dữ liệu (cấu hình formspree_id trong data/site.json).';
        return;
      }
      status.textContent = 'Đang gửi…';
      fetch(form.action, { method: 'POST', body: new FormData(form), headers: { 'Accept': 'application/json' } })
        .then(function (r) {
          if (r.ok) {
            form.reset();
            status.className = 'form-status ok';
            status.textContent = 'Cảm ơn bạn! Yêu cầu đã được gửi. Mực Xưa sẽ phản hồi qua email (mô phỏng).';
          } else { throw new Error(); }
        })
        .catch(function () {
          status.className = 'form-status err';
          status.textContent = 'Chưa gửi được. Vui lòng thử lại sau hoặc dùng phương án Google Forms.';
        });
    });
  }
})();
