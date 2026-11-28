/* ---------- EDIT YOUR CONTENT HERE ---------- */
var WA="2340000000000"; // your WhatsApp number (country code, no +)
function U(id,w){return "https://images.unsplash.com/photo-"+id+"?auto=format&fit=crop&w="+(w||800)+"&q=70"}

/* Portfolio photos: replace img with your own, e.g. "images/wedding-01.jpg" */
var PHOTOS=[
  {c:"Weddings",t:"First dance",id:"1519741497674-611481863552",f:1},
  {c:"Portraits",t:"Golden hour",id:"1531746020798-e6953c6e8e04",f:1},
  {c:"Events",t:"Live moments",id:"1492684223066-81342ee5ff30",f:1},
  {c:"Weddings",t:"The vows",id:"1511285560929-80b456fea0bc",f:1},
  {c:"Nature",t:"Mountain light",id:"1469474968028-56623f02e42e",f:1},
  {c:"Family",t:"Together",id:"1511895426328-dc8714191300",f:1},
  {c:"Weddings",t:"Bride & groom",id:"1537633552985-df8429e8048b"},
  {c:"Portraits",t:"Studio portrait",id:"1494790108377-be9c29b29330"},
  {c:"Portraits",t:"Natural light",id:"1507003211169-0a1dd7228f2d"},
  {c:"Events",t:"Celebration",id:"1514525253161-7a46d19cd819"},
  {c:"Events",t:"The crowd",id:"1540575467063-178a50c2df87"},
  {c:"Nature",t:"Lakeside",id:"1506744038136-46273834b3fb"},
  {c:"Family",t:"Family day",id:"1609220136736-443140cffec6"}
];
var SERVICES=[
  {n:"Wedding Photography",d:"Full-day coverage of your ceremony and reception with an edited online gallery.",p:"From ₦350,000",id:"1519741497674-611481863552",e:"💍"},
  {n:"Portrait Session",d:"A relaxed 1-hour session for individuals, couples or professional headshots.",p:"From ₦60,000",id:"1531746020798-e6953c6e8e04",e:"📸"},
  {n:"Event Coverage",d:"Birthdays, corporate events and parties captured from start to finish.",p:"From ₦150,000",id:"1492684223066-81342ee5ff30",e:"🎉"},
  {n:"Family & Lifestyle",d:"Natural, joyful family photos at home or on location.",p:"From ₦80,000",id:"1511895426328-dc8714191300",e:"👨‍👩‍👧"},
  {n:"Brand & Product",d:"Clean, scroll-stopping photos for your business, products and social media.",p:"From ₦120,000",id:"1542038784456-1ea8e935640e",e:"🛍️"},
  {n:"Photo Editing",d:"Retouching and colour grading of your own photos, delivered fast.",p:"From ₦20,000",id:"1471341971476-ae15ff5dd4ea",e:"🎞️"}
];

var $=function(id){return document.getElementById(id)};
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}

/* ---------- GALLERY ---------- */
var cat="All",shown=[];
function tile(p,i,list){
  return '<button class="ph" data-i="'+i+'" data-l="'+list+'" aria-label="View '+esc(p.t)+'"><img src="'+U(p.id,700)+'" alt="'+esc(p.t)+'" loading="lazy" decoding="async" data-e="📷"><span>'+esc(p.c)+' · '+esc(p.t)+'</span></button>';
}
function renderGallery(){
  var cats=["All"].concat(PHOTOS.map(function(p){return p.c}).filter(function(c,i,a){return a.indexOf(c)===i}));
  $("filters").innerHTML=cats.map(function(c){return '<button class="fb'+(c===cat?' on':'')+'" data-c="'+c+'">'+c+'</button>'}).join("");
  shown=PHOTOS.filter(function(p){return cat==="All"||p.c===cat});
  $("gallery").innerHTML=shown.map(function(p,i){return tile(p,i,"g")}).join("");
}
var feat=PHOTOS.filter(function(p){return p.f});
$("featured").innerHTML=feat.map(function(p,i){return tile(p,i,"f")}).join("");
$("filters").addEventListener("click",function(e){if(e.target.dataset.c){cat=e.target.dataset.c;renderGallery()}});
renderGallery();

/* ---------- LIGHTBOX ---------- */
var cur=[],idx=0,lb=$("lb");
function show(){var p=cur[idx];$("lbImg").src=U(p.id,1600);$("lbImg").alt=p.t;$("lbCap").textContent=p.c+" · "+p.t+"  ("+(idx+1)+"/"+cur.length+")"}
function openLb(list,i){cur=list==="f"?feat:shown;idx=i;show();lb.hidden=false;document.body.style.overflow="hidden"}
function closeLb(){lb.hidden=true;document.body.style.overflow=""}
function step(d){idx=(idx+d+cur.length)%cur.length;show()}
document.addEventListener("click",function(e){
  var b=e.target.closest(".ph");if(b)openLb(b.dataset.l,+b.dataset.i);
});
$("lbClose").onclick=closeLb;$("lbPrev").onclick=function(){step(-1)};$("lbNext").onclick=function(){step(1)};
lb.addEventListener("click",function(e){if(e.target===lb)closeLb()});
document.addEventListener("keydown",function(e){
  if(lb.hidden)return;
  if(e.key==="Escape")closeLb();if(e.key==="ArrowLeft")step(-1);if(e.key==="ArrowRight")step(1);
});
var sx=0;
lb.addEventListener("touchstart",function(e){sx=e.touches[0].clientX},{passive:true});
lb.addEventListener("touchend",function(e){var d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)step(d<0?1:-1)});

/* ---------- SERVICES + BOOKING ---------- */
$("svcGrid").innerHTML=SERVICES.map(function(s){
  return '<div class="c"><img src="'+U(s.id,800)+'" alt="'+esc(s.n)+'" loading="lazy" data-e="'+s.e+'"><div class="t"><h3>'+esc(s.n)+'</h3><p>'+esc(s.d)+'</p><div class="pr"><b>'+esc(s.p)+'</b><a class="btn dark sm" href="#contact" data-book="'+esc(s.n)+'">Book</a></div></div></div>';
}).join("");
$("bSvc").innerHTML=SERVICES.map(function(s){return "<option>"+esc(s.n)+"</option>"}).join("");
$("bDate").min=new Date().toISOString().slice(0,10);
document.addEventListener("click",function(e){var b=e.target.closest("[data-book]");if(b)$("bSvc").value=b.dataset.book});
$("bSend").onclick=function(){
  var n=$("bName").value.trim(),p=$("bPhone").value.trim(),d=$("bDate").value;
  if(!n||!p||!d)return $("bErr").textContent="Please enter your name, phone number and preferred date.";
  $("bErr").textContent="";
  var msg="Booking request\nName: "+n+"\nPhone: "+p+"\nSession: "+$("bSvc").value+"\nDate: "+d+($("bTime").value?"\nTime: "+$("bTime").value:"")+
    ($("bLoc").value?"\nLocation: "+$("bLoc").value:"")+($("bMsg").value?"\nNotes: "+$("bMsg").value:"");
  window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(msg),"_blank");
};

/* ---------- IMAGE FALLBACK ---------- */
document.addEventListener("error",function(e){
  var im=e.target;if(im.tagName!=="IMG"||im.dataset.failed)return;im.dataset.failed=1;
  var em=im.dataset.e||"📷";
  im.src="data:image/svg+xml;utf8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#e6e2da"/><text x="200" y="175" font-size="80" text-anchor="middle">'+em+'</text></svg>');
},true);

/* ---------- HAMBURGER + PAGE ROUTING ---------- */
var bg=$("bg"),nav=$("nav");
function closeNav(){nav.classList.remove("open");bg.classList.remove("open");bg.setAttribute("aria-expanded","false")}
bg.onclick=function(){var o=nav.classList.toggle("open");bg.classList.toggle("open",o);bg.setAttribute("aria-expanded",o)};
function route(){
  var p=(location.hash||"#home").slice(1);
  if(["home","portfolio","about","services","contact"].indexOf(p)<0)p="home";
  document.body.dataset.page=p;
  document.querySelectorAll("nav.links a[data-p]").forEach(function(a){a.classList.toggle("on",a.dataset.p===p)});
  closeNav();window.scrollTo(0,0);
}
window.addEventListener("hashchange",route);
$("yr").textContent=new Date().getFullYear();
route(); 