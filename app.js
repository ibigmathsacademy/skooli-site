var WA="919004484333";
function wa(t){return"https://wa.me/"+WA+"?text="+encodeURIComponent(t)}
var d="Hi Skooli, I'd like to know more about online maths tutoring.";
["waTop","waBar"].forEach(function(i){var e=document.getElementById(i);if(e)e.href=wa(d)});
document.querySelectorAll("[data-wa]").forEach(function(e){e.href=wa(d)});
var f=document.getElementById("demoForm");
if(f)f.addEventListener("submit",function(e){e.preventDefault();var v=function(i){return document.getElementById(i).value.trim()};
window.open(wa("Hi Skooli, I'd like to book a free demo.\nStudent: "+v("n")+"\nCourse: "+v("c")+"\nBoard/course: "+(v("b")||"not sure")+"\nCountry/time zone: "+v("z")),"_blank","noopener")});
