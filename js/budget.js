// kthen null nese shuma nuk eshte ne rregull (lejon edhe presje)
function parseAmount(text) {
  var clean = String(text).trim().replace(",", ".");
  if (!/^\d+(\.\d{1,2})?$/.test(clean)) return null;
  var value = Number(clean);
  return value > 0 ? value : null;
}

$(function () {
  var currencies = ["EUR", "ALL", "USD", "GBP", "CHF", "TRY"];
  var rates = null;

  currencies.forEach(function (code) {
    $("#from, #to").append($("<option>").val(code).text(code));
  });
  $("#from").val("EUR");
  $("#to").val("ALL");

  function convert() {
    var amount = parseAmount($("#amount").val());
    var valid = amount !== null;

    $("#amount").toggleClass("is-invalid", !valid);
    $("#amount-error").text(valid ? "" : "Shkruani një numër më të madh se 0.");

    if (!rates) return;
    if (!valid) {
      $("#result").text("—");
      return;
    }

    var from = $("#from").val();
    var to = $("#to").val();
    var result = amount / rates[from] * rates[to];
    $("#result").text(amount.toFixed(2) + " " + from + " = " + result.toFixed(2) + " " + to);
  }

  $("#amount").on("input", convert);
  $("#from, #to").on("change", convert);

  $.getJSON("https://open.er-api.com/v6/latest/EUR")
    .done(function (data) {
      if (data.result !== "success") {
        $("#result").text("Kurset nuk u ngarkuan. Provoni përsëri më vonë.");
        return;
      }
      rates = data.rates;
      convert();
    })
    .fail(function () {
      $("#result").text("Kurset nuk u ngarkuan. Kontrolloni internetin.");
    });
});

// kartela lart
(function () {
  var budget = 0;
  var spent = 0;

  function updateSummary() {
    var left = (Math.round(budget * 100) - Math.round(spent * 100)) / 100;
    var percent = budget > 0 ? Math.min(spent / budget * 100, 100) : 0;
    var over = budget > 0 && left < 0;

    $("#sum-budget").text(budget.toFixed(2) + " €");
    $("#sum-spent").text(spent.toFixed(2) + " €");
    $("#sum-left").text(budget > 0 ? left.toFixed(2) + " €" : "—").toggleClass("over", over);
    $("#progress-bar").css("width", percent + "%").toggleClass("over", over);
  }

  // totali vjen nga React
  $(document).on("expenses:changed", function (event, total) {
    spent = total;
    updateSummary();
  });

  $("#budget").on("input", function () {
    var text = $(this).val();
    var value = parseAmount(text);
    var invalid = text.trim() !== "" && value === null;

    $(this).toggleClass("is-invalid", invalid);
    $("#budget-error").text(invalid ? "Shkruani një numër më të madh se 0." : "");

    budget = value || 0;
    try {
      localStorage.setItem("budget", budget);
    } catch (e) {}
    updateSummary();
  });

  try {
    budget = Number(localStorage.getItem("budget")) || 0;
  } catch (e) {}
  if (budget > 0) $("#budget").val(budget);
  updateSummary();
})();
