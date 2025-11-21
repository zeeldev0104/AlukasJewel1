$(document).ready(function () {
  $("#searchBtn").click(function (e) {
    e.preventDefault();
    $(".search-form").toggleClass("d-none");
  });
});

$(function () {
  var lastScrollTop = 0,
    delta = 15,
    announcementBarHeight = 141;

  $(window).scroll(function (event) {
    var st = $(this).scrollTop();

    if (Math.abs(lastScrollTop - st) <= delta) return;
    if (st > lastScrollTop && lastScrollTop > 0) {
      $(".nav-main").css("top", "-" + announcementBarHeight + "px");
      $(".announcement-bar").css("top", "0");
    } else {
      if (st > 80) {
        $(".nav-main").css("top", "0");
        $(".announcement-bar").css("top", announcementBarHeight + "px");
      } else {
        $(".nav-main").css("top", "38px");
        $(".announcement-bar").css("top", "0");
      }
    }
    lastScrollTop = st;
  });
});

const navbarToggler = document.getElementById("navbarToggler");
const navbarIcon = navbarToggler.querySelector(".fa-bars");
const navbarIconHidden = navbarToggler.querySelector(".fa-xmark");

navbarToggler.addEventListener("click", () => {
  navbarIcon.classList.toggle("navbar-toggle-icon-hidden");
  navbarIconHidden.classList.toggle("navbar-toggle-icon-hidden");
});

$(document).ready(function () {
  $(window)
    .resize(function () {
      if ($(window).width() < 575) {
        $(".sub-menu").hide();
      } else {
        $(".sub-menu").show();
      }
    })
    .resize();

  $(document).ready(function () {
    $(".main-menu").click(function () {
      $(this).toggleClass("active").next(".sub-menu").slideToggle(200);
    });
  });
});
