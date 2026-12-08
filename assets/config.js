/* ─────────────────────────────────────────────────────────────
   신청 구글폼 링크
   폼이 준비되면 아래 따옴표 안에 구글폼 "응답용 링크"를 넣으세요.
   (예: https://docs.google.com/forms/d/e/XXXX/viewform 또는 https://forms.gle/XXXX)
   비워 두면 신청 버튼이 상세페이지의 신청 안내 칸으로 이동하고,
   그 칸에 "신청 폼 준비 중" 안내가 나옵니다.
   ───────────────────────────────────────────────────────────── */
window.APPLY_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSdxjcC7nGKuwFtdD9ZNc6aIdkkQOBDwVCvuGcOjJckqrYPQPg/viewform";

/* 아래는 수정하지 않아도 됩니다 */
(function () {
  var url = (window.APPLY_FORM_URL || "").trim();
  var inCourse = /\/courses\//.test(location.pathname);
  var fallback = inCourse ? "#apply" : "courses/claude-cowork.html#apply";

  function wire() {
    document.querySelectorAll("[data-apply]").forEach(function (a) {
      if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; }
      else { a.href = fallback; a.removeAttribute("target"); }
    });

    var slot = document.getElementById("form-slot");
    if (!slot) return;
    if (url && /docs\.google\.com\/forms\//.test(url)) {
      var src = url + (url.indexOf("?") > -1 ? "&" : "?") + "embedded=true";
      slot.innerHTML = '<iframe class="form-frame" src="' + src.replace(/"/g, "&quot;") + '" title="교육 신청 폼" loading="lazy">불러오는 중…</iframe>';
      slot.classList.add("ready");
    } else if (url) {
      // forms.gle 같은 짧은 링크는 화면에 넣을 수 없어 새 창으로 엽니다
      slot.innerHTML = '<div class="form-wait"><b>온라인 신청 폼</b><p>아래 버튼을 누르면 신청 폼이 새 창으로 열립니다.</p><a class="btn" href="' + url.replace(/"/g, "&quot;") + '" target="_blank" rel="noopener">신청 폼 열기</a></div>';
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wire); else wire();
})();
