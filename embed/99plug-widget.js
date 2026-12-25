(function () {
  "use strict";
  var s = document.currentScript;
  if (!s) return;
  var industry = (s.getAttribute("data-industry") || "business").toLowerCase();
  var theme = (s.getAttribute("data-theme") || "dark").toLowerCase();
  var targetUrl = "https://99plug.com/stack/" + encodeURIComponent(industry) + "?utm_source=" + encodeURIComponent(location.hostname) + "&utm_medium=embed_widget";

  var wrap = document.createElement("div");
  wrap.setAttribute("data-99plug-widget", "true");
  wrap.style.cssText = [
    "display:inline-flex",
    "align-items:center",
    "gap:8px",
    "padding:6px 12px",
    "border-radius:999px",
    "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif",
    "font-size:12px",
    "line-height:1.2",
    theme === "light"
      ? "background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;"
      : "background:#0f172a;color:#f1f5f9;border:1px solid #334155;"
  ].join(";");

  var dot = document.createElement("span");
  dot.style.cssText = "width:8px;height:8px;border-radius:50%;background:#22c55e;display:inline-block;flex-shrink:0;";

  var link = document.createElement("a");
  link.href = targetUrl;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = "Powered by 99plug Open-Source Stack — Cut SaaS Bills 70% →";
  link.style.cssText = "color:inherit;text-decoration:none;font-weight:600;";

  wrap.appendChild(dot);
  wrap.appendChild(link);
  s.parentNode.insertBefore(wrap, s.nextSibling);
})();
