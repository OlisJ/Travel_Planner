$(function () {
  $(".nav-toggle").on("click", function () {
    $(".nav-links").toggleClass("open");
    const isOpen = $(".nav-links").hasClass("open");
    $(this).attr("aria-expanded", isOpen).text(isOpen ? "✕" : "☰");
  });

  const current = window.location.pathname.split("/").pop() || "index.html";
  $(".nav-links a").each(function () {
    const target = $(this).attr("href").split("/").pop();
    if (target === current) $(this).addClass("active");
  });

  $(document).on("click", 'a[href^="#"]', function (e) {
    const id = $(this).attr("href");
    if (id.length > 1 && $(id).length) {
      e.preventDefault();
      const navHeight = $(".navbar").outerHeight() || 0;
      $("html, body").animate({ scrollTop: $(id).offset().top - navHeight - 10 }, 600);
      $(".nav-links").removeClass("open");
      $(".nav-toggle").text("☰");
    }
  });

  $(".js-year").text(new Date().getFullYear());
});
