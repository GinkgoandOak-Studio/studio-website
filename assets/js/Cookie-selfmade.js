// 当页面加载时，显示Cookie隐私对话框
$(document).ready(function() {
  $("#cookie-consent").show();
});

// 当用户单击"接受"按钮时，接受Cookie
$("#cookie-consent input[value='接受']").on("click", function() {
  $.cookie("cookie-consent", "yes", {
    expires: 365,
    sameSite: "strict",
  });
  $("#cookie-consent").hide();
});

// 当用户单击"拒绝"按钮时，拒绝Cookie
$("#cookie-consent input[value='拒绝']").on("click", function() {
  $.removeCookie("cookie-consent");
  $("#cookie-consent").hide();
});