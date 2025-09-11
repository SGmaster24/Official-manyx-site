document.getElementById("mobile-menu").style.transform = "translateX(100%)";
let openNav = () => {
  document.getElementById("mobile-menu").style.transform = "translateX(0)";
};
let closeNav = () => {
  document.getElementById("mobile-menu").style.transform = "translateX(100%)";
};
let mql = window.matchMedia("(max-width:378px)");
let btn = document.querySelectorAll("#btn");
console.log(btn[0].innerHTML.includes("View portfolio"));
if (mql.matches && btn[0].innerHTML.includes("View portfolio")) {
  btn[0].innerHTML = "Portfolio";
  btn[1].innerHTML = "Portfolio";
  btn[2].innerHTML = "Portfolio";
  btn[3].innerHTML = "Portfolio";
} else if (!mql.matches && btn[0].innerHTML.includes("Portfolio")) {
  btn[0].innerHTML = "View portfolio";
  btn[1].innerHTML = "View portfolio";
  btn[2].innerHTML = "View portfolio";
  btn[3].innerHTML = "View portfolio";
}
