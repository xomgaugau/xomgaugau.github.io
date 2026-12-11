/* Xóm Gâu Gâu – script chung. Không cần sửa file này. */
{
  const $ = (s, r = document) => r.querySelector(s);
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const css = v => String(v ?? "").replace(/["\\()\s]/g, m => encodeURIComponent(m));

  /* Chuyển trang trong web không lưu vào lịch sử trình duyệt:
     bấm "Quay lại" sẽ thoát khỏi web ngay, thay vì đi lùi qua từng trang đã xem. */
  document.addEventListener("click", e => {
    const a = e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target && a.target !== "_self") return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || !/\.html$|\/$/.test(url.pathname)) return;
    if (url.pathname === location.pathname && url.hash) return;
    e.preventDefault();
    location.replace(url.href);
  });

  /* Menu điện thoại */
  const header = $(".site-header");
  const btn = $(".menu-btn");
  if (btn && header) {
    btn.addEventListener("click", () => {
      const open = header.classList.toggle("menu-open");
      btn.setAttribute("aria-expanded", open);
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && header.classList.contains("menu-open")) { header.classList.remove("menu-open"); btn.setAttribute("aria-expanded", false); btn.focus(); }
    });
  }

  /* Các con số nổi bật */
  const soLieu = typeof SO_LIEU !== "undefined" ? SO_LIEU : [];
  document.querySelectorAll("[data-so-lieu]").forEach(box => {
    box.innerHTML = soLieu.map(s => `<div class="stat"><b>${esc(s.so)}</b><span>${esc(s.chu)}</span></div>`).join("");
    box.hidden = !soLieu.length;
  });

  /* Trước – sau */
  const ts = typeof TRUOC_SAU !== "undefined" ? TRUOC_SAU : [];
  const tsBox = $("[data-truoc-sau]");
  if (tsBox) {
    if (ts.length) {
      tsBox.innerHTML = ts.map(b => `
        <article class="card ba">
          <div class="pair">
            <div><div class="photo" style="background-image:url(${css(b.truoc)}),var(--paw)" role="img" aria-label="Bé lúc mới được cứu"></div><span class="tag">TRƯỚC</span></div>
            <div><div class="photo" style="background-image:url(${css(b.sau)}),var(--paw)" role="img" aria-label="Bé hiện tại"></div><span class="tag tag--sau">SAU</span></div>
          </div>
          ${b.ten ? `<h3 class="h3">${esc(b.ten)}</h3>` : ""}
          ${b.chuyen ? `<p class="small">${esc(b.chuyen)}</p>` : ""}
        </article>`).join("");
    } else {
      tsBox.innerHTML = `<div class="card card--nhat center"><p>Những câu chuyện đầu tiên đang được Xóm chuẩn bị và sẽ sớm có mặt tại đây.</p></div>`;
    }
  }

  /* Các bé chờ nhà */
  const beBox = $("[data-cac-be]");
  if (beBox) {
    const slides = typeof SLIDES_NHUNG !== "undefined" ? SLIDES_NHUNG.trim() : "";
    const be = typeof CAC_BE !== "undefined" ? CAC_BE : [];
    if (/^https:\/\/docs\.google\.com\//.test(slides)) {
      beBox.innerHTML = `<iframe class="embed" src="${esc(slides)}" title="Các bé đang chờ nhà" loading="lazy" allowfullscreen></iframe>`;
    } else if (be.length) {
      beBox.innerHTML = `<div class="grid-2 grid-4">${be.map(b => `
        <article class="card pet">
          <div class="photo" style="background-image:url(${css(b.anh)}),var(--paw)" role="img" aria-label="Ảnh bé ${esc(b.ten)}"></div>
          ${b.ten ? `<h3 class="h3">${esc(b.ten)}</h3>` : ""}
          ${b.thong_tin ? `<p class="small">${esc(b.thong_tin)}</p>` : ""}
          ${b.tinh_cach ? `<p class="note">${esc(b.tinh_cach)}</p>` : ""}
        </article>`).join("")}</div>`;
    } else {
      beBox.innerHTML = `<div class="card card--nhat center"><p>Danh sách các bé đang được Xóm cập nhật. Gọi hoặc nhắn Zalo cho chị Huyền để hỏi về các bé đang chờ nhà nhé.</p></div>`;
    }
  }

  /* Sao chép số tài khoản */
  document.querySelectorAll("[data-copy]").forEach(b => {
    b.addEventListener("click", async () => {
      const out = b.parentElement.querySelector(".toast");
      try { await navigator.clipboard.writeText(b.dataset.copy); if (out) out.textContent = "Đã sao chép số tài khoản."; }
      catch { if (out) out.textContent = "Chưa sao chép được, bạn bấm giữ vào số tài khoản để chép nhé."; }
    });
  });
}
