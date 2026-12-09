/* Cong passcode dung chung - Apps cua thay Thuong (hohaithuong.github.io)
   Muc dich: chan hoc sinh / nguoi la bam vao tool. Nhap dung 1 lan, may do se nho.
   Doi ma: sua HASH trong file nay roi day lai - moi trang dung chung file nay deu ap ma moi,
   may da nho ma cu se bi doi nhap lai. */
(function () {
  var HASH = "13281d281f3816a5face099f8d8c662ecbd50a19c339f8d625e7389fd0843e8c";
  var KEY = "hht_gate_token";
  try { if (localStorage.getItem(KEY) === HASH) return; } catch (e) {}
  function sha256(str) {
    return crypto.subtle.digest("SHA-256", new TextEncoder().encode(str)).then(function (buf) {
      return Array.prototype.map.call(new Uint8Array(buf), function (b) {
        return ("0" + b.toString(16)).slice(-2);
      }).join("");
    });
  }
  function show() {
    if (!document.body) { document.addEventListener("DOMContentLoaded", show); return; }
    var ov = document.createElement("div");
    ov.setAttribute("style", "position:fixed;inset:0;z-index:2147483647;background:#eef2ff;display:flex;align-items:center;justify-content:center;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;padding:16px;");
    ov.innerHTML =
      '<div style="background:#fff;border-radius:16px;box-shadow:0 4px 24px rgba(30,64,175,.18);padding:28px 24px;max-width:320px;width:100%;text-align:center;">' +
      '<div style="font-size:34px;">🔒</div>' +
      '<div style="margin-top:8px;font-size:18px;font-weight:800;color:#1e40af;">Khu vực giáo viên</div>' +
      '<p style="margin-top:6px;font-size:13.5px;color:#64748b;line-height:1.45;">Nhập mã 8 số để mở. Học sinh vui lòng quay lại trang bài tập nhé.</p>' +
      '<input id="hhtGateIn" type="password" inputmode="numeric" autocomplete="off" maxlength="8" placeholder="••••••••" style="margin-top:14px;width:100%;box-sizing:border-box;font-size:22px;letter-spacing:6px;text-align:center;padding:10px;border:1.5px solid #cbd5e1;border-radius:10px;outline:none;">' +
      '<div id="hhtGateErr" style="margin-top:8px;font-size:13px;color:#dc2626;min-height:18px;"></div>' +
      '<button id="hhtGateBtn" style="margin-top:6px;width:100%;font-size:15px;font-weight:700;color:#fff;background:#2563eb;border:none;border-radius:10px;padding:11px;cursor:pointer;">Mở khóa</button>' +
      "</div>";
    document.body.appendChild(ov);
    document.body.style.overflow = "hidden";
    var inp = ov.querySelector("#hhtGateIn"), err = ov.querySelector("#hhtGateErr");
    function tryOpen() {
      var v = (inp.value || "").trim();
      if (!v) return;
      sha256(v).then(function (h) {
        if (h === HASH) {
          try { localStorage.setItem(KEY, HASH); } catch (e) {}
          document.body.style.overflow = "";
          ov.remove();
        } else {
          err.textContent = "Sai mã, thử lại nhé.";
          inp.select();
        }
      });
    }
    ov.querySelector("#hhtGateBtn").addEventListener("click", tryOpen);
    inp.addEventListener("keydown", function (e) { if (e.key === "Enter") tryOpen(); });
    inp.focus();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", show); else show();
})();
