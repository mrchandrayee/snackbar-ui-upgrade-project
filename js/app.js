const toast=document.querySelector("#toast");
let toastTimer;
function notify(message){
  toast.textContent=message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>toast.classList.remove("show"),1800);
}
function hideSnackbar(element){
  element.classList.add("is-hidden");
}
function showSnackbar(element){
  element.classList.remove("is-hidden");
}
const basic=document.querySelector("#basicSnackbar");
const premium=document.querySelector("#premiumSnackbar");
document.querySelector("#basicDismiss").addEventListener("click",()=>{
  hideSnackbar(basic);notify("Update dismissed");
});
document.querySelector("#basicClose").addEventListener("click",()=>{
  hideSnackbar(basic);notify("Basic snackbar closed");
});
document.querySelector("#premiumClose").addEventListener("click",()=>{
  hideSnackbar(premium);notify("Premium snackbar closed");
});
document.querySelector("#learnMore").addEventListener("click",()=>{
  notify("Update 3.2 · Performance improvements");
});
document.querySelector("#reopenBasic").addEventListener("click",()=>{
  showSnackbar(basic);notify("Basic snackbar shown");
});
document.querySelector("#reopenPremium").addEventListener("click",()=>{
  showSnackbar(premium);notify("Premium snackbar shown");
});
