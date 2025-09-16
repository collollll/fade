$(function () {
  let total = $(".panel li").length;

  let i = 0;

  let stop;

  // let go = (300 / total) * (i + 1);
  $(".arr .bar .left").text(i + 1); // html에서 .left를 비워뒀기 때문에 이걸 삭제하면 "1"이 안나옴, 함수 fade()에서 적용되면 "2" 부터 출력됨
  $(".arr .bar .right").text(total);

  function fade() {
    $(".panel li").fadeOut();
    $(".panel li").eq(i).fadeIn();
    $(".navi li").removeClass("on");
    $(".navi li").eq(i).addClass("on");
    $(".arr .bar span")
      .stop()
      .animate({ width: (i + 1) * (300 / total) });
    $(".arr .bar .left").text(i + 1);
  }
  // **
  // let bar = 25 * (i + 1);
  // $(".bar > div").animate({"width":`${bar}%`})
  // 하 왜 이런 생각을 못했지??? 숫자를 먼저 계산한 다음에 그걸 벡틱을 이용해서 px이든 %든 넣으면 되는 것을...

  start();
  function start() {
    stop = setInterval(function () {
      if (i == total - 1) {
        i = 0;
      } else {
        i++;
      }
      fade();
    }, 1000);
  }

  $(".next").on("click", function () {
    clearInterval(stop);
    if (i == total - 1) {
      i = 0;
    } else {
      i++;
    }
    fade();
    start();
  });

  $(".prev").on("click", function () {
    clearInterval(stop);
    if (i == 0) {
      i = total - 1;
    } else {
      i--;
    }
    fade();
    start();
  });

  $(".navi li").on("click", function () {
    clearInterval(stop);
    i = $(this).index();
    fade();
    start();
  });
});
