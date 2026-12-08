/* ─────────────────────────────────────────────────────────────
   신청 구글폼 링크
   폼이 준비되면 아래 따옴표 안에 구글폼 "응답용 링크"를 넣으세요.
   (예: https://docs.google.com/forms/d/e/XXXX/viewform 또는 https://forms.gle/XXXX)
   넣으면 모든 "교육 신청하기" 버튼이 새 창으로 신청 폼을 엽니다.
   비워 두면 버튼이 상세페이지의 신청 칸으로 이동하고, 그 칸에 "신청 폼 준비 중" 안내가 나옵니다.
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

    // 상세페이지 신청 칸: 폼을 페이지에 넣지 않고, 버튼을 눌러 신청 폼으로 이동
    var slot = document.getElementById("form-slot");
    if (slot && url) {
      var wait = slot.querySelector(".form-wait.pending");
      var ready = slot.querySelector(".form-wait.ready");
      if (wait) wait.hidden = true;
      if (ready) ready.hidden = false;
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wire); else wire();
})();
