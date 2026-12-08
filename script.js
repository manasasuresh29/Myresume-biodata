$(function () {
  $("#skillsToggle").on("click", function () {
    const isExpanded = $(this).attr("aria-expanded") === "true";
    $("#skills").stop(true, true).slideToggle(200);
    $(this).attr("aria-expanded", String(!isExpanded));
  });

  $(".print-button").on("click", function () {
    window.print();
  });

  $(".current-year").text(new Date().getFullYear());
});
