(function(){
var WA="919800000000";
var today=new Date().toISOString().split("T")[0];
document.querySelectorAll('input[type=date]').forEach(function(d){d.min=today});
function open(t){window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(t),"_blank","noopener")}
var q=document.getElementById("quick");
if(q)q.addEventListener("submit",function(e){e.preventDefault();
 open("Hello, is "+q["q-type"].value+" available from "+q["q-in"].value+" to "+q["q-out"].value+"?")});
var b=document.getElementById("book");
if(b){var p=new URLSearchParams(location.search).get("room");if(p)b.room.value=p;
 b.addEventListener("submit",function(e){e.preventDefault();
  var err=document.getElementById("err");err.textContent="";
  if(b.out.value<=b.in.value){err.textContent="Check-out date must be after check-in date.";return}
  open("Booking request\nName: "+b.name.value+"\nPhone: "+b.phone.value+"\nRoom: "+b.room.value+"\nCheck-in: "+b.in.value+"\nCheck-out: "+b.out.value+"\n"+b.msg.value)})}

/* 3D: drag-to-rotate building */
var bld=document.getElementById("bld");
if(bld){var x0=0,ry=-30,on=false;
 var set=function(){bld.style.transform="rotateX(-10deg) rotateY("+ry+"deg)"};
 bld.parentNode.addEventListener("pointerdown",function(e){on=true;x0=e.clientX;bld.classList.add("drag");
  var m=getComputedStyle(bld).transform;if(m&&m!=="none"){var v=m.match(/matrix3d\((.+)\)/);if(v){var a=v[1].split(",");ry=Math.atan2(-a[2],a[0])*180/Math.PI}}set()});
 window.addEventListener("pointermove",function(e){if(!on)return;ry+=(e.clientX-x0)*.6;x0=e.clientX;set()});
 window.addEventListener("pointerup",function(){on=false})}

/* 3D: mouse tilt on cards */
if(!matchMedia("(prefers-reduced-motion:reduce)").matches&&matchMedia("(hover:hover)").matches){
 document.querySelectorAll(".tilt").forEach(function(c){
  c.addEventListener("mousemove",function(e){var r=c.getBoundingClientRect();
   var px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;
   c.style.transform="rotateY("+px*10+"deg) rotateX("+-py*10+"deg) translateZ(8px)"});
  c.addEventListener("mouseleave",function(){c.style.transform=""})})}

/* tap to flip room cards on touch screens */
document.querySelectorAll(".flip").forEach(function(f){f.addEventListener("click",function(e){if(e.target.tagName!=="A")f.classList.toggle("on")})});
})();
