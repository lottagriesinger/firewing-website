const products={
 red:{id:"red",name:"RED RUSH",flavor:"BERRY BLAST",price:2.99,color:"#ff1637",image:"assets/red-wing.jpg",desc:"Fruchtiger Beerengeschmack mit funktionalen Inhaltsstoffen – für deine nächsten Momente voller Action.",ingredients:["Glukosesirup","Zucker","Gelatine (Konzeptrezeptur)","Fruchtaromen","Koffein (Konzeptangabe)","Vitamin B6 (Konzeptangabe)"],nutrition:[["Energie","1450 kJ / 340 kcal"],["Fett","0,2 g"],["davon gesättigte Fettsäuren","0,1 g"],["Kohlenhydrate","80 g"],["davon Zucker","56 g"],["Eiweiß","6,0 g"],["Salz","0,1 g"],["Koffein","80 mg"],["Vitamin B6","1,4 mg"]]},
 blue:{id:"blue",name:"SKY BREEZE",flavor:"BLUEBERRY",price:2.99,color:"#00a9ff",image:"assets/blue-wing.jpg",desc:"Frischer Blaubeergeschmack mit einem kühlen Kick für deinen aktiven Alltag.",ingredients:["Glukosesirup","Zucker","Gelatine (Konzeptrezeptur)","Blaubeeraroma","Koffein (Konzeptangabe)","Vitamin B6 (Konzeptangabe)"],nutrition:[["Energie","1440 kJ / 339 kcal"],["Fett","0,2 g"],["davon gesättigte Fettsäuren","0,1 g"],["Kohlenhydrate","79 g"],["davon Zucker","54 g"],["Eiweiß","6,0 g"],["Salz","0,1 g"],["Koffein","80 mg"],["Vitamin B6","1,4 mg"]]},
 yellow:{id:"yellow",name:"SUN BOOST",flavor:"TROPICAL",price:2.99,color:"#ffb521",image:"assets/yellow-wing.jpg",desc:"Exotischer Tropical-Geschmack für sonnige Momente und neue Abenteuer.",ingredients:["Glukosesirup","Zucker","Gelatine (Konzeptrezeptur)","Tropische Fruchtaromen","Koffein (Konzeptangabe)","Vitamin B6 (Konzeptangabe)"],nutrition:[["Energie","1460 kJ / 343 kcal"],["Fett","0,2 g"],["davon gesättigte Fettsäuren","0,1 g"],["Kohlenhydrate","81 g"],["davon Zucker","57 g"],["Eiweiß","5,9 g"],["Salz","0,1 g"],["Koffein","80 mg"],["Vitamin B6","1,4 mg"]]}
};
const cart={};let modalId="red",modalTab="overview",toastTimer;
const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
const money=n=>n.toLocaleString("de-DE",{style:"currency",currency:"EUR"});
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2300)}
function add(id,n=1){cart[id]=(cart[id]||0)+n;if(cart[id]<=0)delete cart[id];renderCart();toast(`${products[id].name} ${n>0?"hinzugefügt":"aktualisiert"}`)}
function renderCart(){let count=Object.values(cart).reduce((a,b)=>a+b,0);$("#cartCount").textContent=count;$("#drawerCount").textContent=`(${count})`;$("#emptyCart").style.display=count?"none":"block";$("#cartSummary").style.display=count?"block":"none";$("#cartItems").innerHTML=Object.entries(cart).map(([id,q])=>{let p=products[id];return `<div class="cart-row"><div class="cart-thumb"><img src="${p.image}" alt=""></div><div><h3 style="color:${p.color}">${p.name}</h3><p>${p.flavor} · ${money(p.price)}</p><div class="qty"><button data-qty="${id}" data-delta="-1">−</button><span>${q}</span><button data-qty="${id}" data-delta="1">+</button></div></div><strong>${money(p.price*q)}</strong></div>`}).join("");$("#subtotal").textContent=money(Object.entries(cart).reduce((s,[id,q])=>s+products[id].price*q,0))}
function openCart(){$("#cartDrawer").classList.add("open");$("#overlay").classList.add("open");$("#cartDrawer").setAttribute("aria-hidden","false");document.body.classList.add("lock")}
function closeCart(){$("#cartDrawer").classList.remove("open");$("#overlay").classList.remove("open");$("#cartDrawer").setAttribute("aria-hidden","true");document.body.classList.remove("lock")}
function modalContent(){const p=products[modalId];$("#modalTabContent").className="modal-tab-content";if(modalTab==="overview")$("#modalTabContent").innerHTML=`<p>${p.desc}</p><ul><li>Einzigartige Flügelform</li><li>Fruchtiger Geschmack</li><li>60 g Konzept-Packung</li></ul>`;if(modalTab==="ingredients")$("#modalTabContent").innerHTML=`<strong>Inhaltsstoffe (Platzhalter)</strong><ul>${p.ingredients.map(i=>`<li>${i}</li>`).join("")}</ul><p>Die endgültige Rezeptur, Allergene und Spurenhinweise müssen fachlich geprüft werden.</p>`;if(modalTab==="nutrition")$("#modalTabContent").innerHTML=`<p>Nährwerte pro 100 g – Konzeptangaben</p><table class="nutrition-table">${p.nutrition.map(row=>`<tr><td>${row[0]}</td><td>${row[1]}</td></tr>`).join("")}</table><p>Vor Veröffentlichung durch geprüfte Angaben ersetzen.</p>`;$$("[data-modal-tab]").forEach(b=>b.classList.toggle("active",b.dataset.modalTab===modalTab))}
function openProduct(id){modalId=id;modalTab="overview";let p=products[id];$("#modalImage").innerHTML=`<img src="${p.image}" alt="${p.name} Flügel-Gummi">`;$("#modalTitle").textContent=p.name;$("#modalSubtitle").textContent=p.flavor;$("#modalDescription").textContent=p.desc;$("#modalPrice").textContent=money(p.price);modalContent();$("#productModal").classList.add("open");$("#productModal").setAttribute("aria-hidden","false");document.body.classList.add("lock")}
function closeProduct(){$("#productModal").classList.remove("open");$("#productModal").setAttribute("aria-hidden","true");document.body.classList.remove("lock")}
document.addEventListener("click",e=>{let a=e.target.closest("[data-add]");if(a){add(a.dataset.add);return}let d=e.target.closest("[data-details]");if(d){openProduct(d.dataset.details);return}let q=e.target.closest("[data-qty]");if(q){add(q.dataset.qty,Number(q.dataset.delta));return}let t=e.target.closest("[data-modal-tab]");if(t){modalTab=t.dataset.modalTab;modalContent();return}let sc=e.target.closest("[data-scroll]");if(sc){e.preventDefault();document.querySelector(sc.dataset.scroll).scrollIntoView({behavior:"smooth"});return}});
$("#openCart").addEventListener("click",openCart);$("#closeCart").addEventListener("click",closeCart);$("#overlay").addEventListener("click",closeCart);$("#closeModal").addEventListener("click",closeProduct);$("#modalAdd").addEventListener("click",()=>{add(modalId);closeProduct();openCart()});$("#checkout").addEventListener("click",()=>toast("Demo-Shop: Checkout und Zahlung sind nicht aktiviert."));$("#productModal").addEventListener("click",e=>{if(e.target.id==="productModal")closeProduct()});
function closeMenu(){const nav=$("#nav"),toggle=$("#menuToggle");nav.classList.remove("open");toggle.textContent="☰";toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-label","Navigation öffnen");}
$("#menuToggle").addEventListener("click",()=>{const nav=$("#nav"),toggle=$("#menuToggle"),isOpen=nav.classList.toggle("open");toggle.textContent=isOpen?"×":"☰";toggle.setAttribute("aria-expanded",String(isOpen));toggle.setAttribute("aria-label",isOpen?"Navigation schließen":"Navigation öffnen");});
$("#nav").querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
window.addEventListener("resize",()=>{if(window.innerWidth>650)closeMenu()});
$("#newsletter").addEventListener("submit",e=>{e.preventDefault();$("#newsletterMessage").textContent="Danke! Dies ist ein Demo-Formular – es wurde nichts versendet.";e.target.reset()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeCart();closeProduct();$("#nav").classList.remove("open")}});
renderCart();

// Rezensionen: Beispieldaten sind gekennzeichnet; neue Einträge gelten nur für diese Sitzung.
let selectedReviewRating=0;
const ratingButtons=document.querySelectorAll("[data-rating]");
function setReviewRating(value){selectedReviewRating=Number(value);document.querySelector("#reviewRating").value=String(selectedReviewRating);ratingButtons.forEach(button=>{const active=selectedReviewRating>0&&Number(button.dataset.rating)<=selectedReviewRating;button.classList.toggle("selected",active);button.classList.remove("active");button.setAttribute("aria-checked",Number(button.dataset.rating)===selectedReviewRating?"true":"false")})}
ratingButtons.forEach(button=>{button.setAttribute("role","radio");button.addEventListener("click",()=>setReviewRating(button.dataset.rating));button.addEventListener("mouseenter",()=>ratingButtons.forEach(star=>star.classList.toggle("active",Number(star.dataset.rating)<=Number(button.dataset.rating))))});
document.querySelector(".rating-picker")?.addEventListener("mouseleave",()=>ratingButtons.forEach(star=>star.classList.remove("active")));
document.querySelector("#reviewForm")?.addEventListener("submit",event=>{event.preventDefault();const form=event.currentTarget;const name=form.elements.name.value.trim(),flavor=form.elements.flavor.value,title=form.elements.title.value.trim(),textValue=form.elements.text.value.trim();if(!name||!title||!textValue)return;if(selectedReviewRating<1){document.querySelector("#reviewMessage").textContent="Bitte wähle zuerst eine Sternebewertung.";return;}const safe=value=>String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));const stars="★★★★★".slice(0,selectedReviewRating)+"☆☆☆☆☆".slice(0,5-selectedReviewRating);const flavorClass=flavor==="SKY BREEZE"?"blue-text":flavor==="SUN BOOST"?"yellow-text":"";const card=document.createElement("article");card.className="review-card";card.innerHTML=`<div class="review-card-top"><span class="review-stars" aria-label="${selectedReviewRating} von 5 Sternen">${stars}</span><span class="review-flavor ${flavorClass}">${safe(flavor)}</span></div><h3>${safe(title)}</h3><p>${safe(textValue)}</p><div class="review-author"><span class="review-avatar">${safe(name.charAt(0).toUpperCase())}</span><span><b>${safe(name)}</b><small>Gerade eben · lokale Demo</small></span><span class="review-date">${"★".repeat(selectedReviewRating)}</span></div>`;document.querySelector("#reviewList").prepend(card);const cards=[...document.querySelectorAll("#reviewList .review-card")];const total=cards.reduce((sum,item)=>sum+Number(item.querySelector(".review-stars").getAttribute("aria-label")?.match(/\\d+/)?.[0]||5),0);document.querySelector("#reviewCount").textContent=String(cards.length);document.querySelector("#averageRating").textContent=(total/cards.length).toLocaleString("de-DE",{minimumFractionDigits:1,maximumFractionDigits:1});document.querySelector("#reviewMessage").textContent="Danke für dein Feedback! Die Rezension ist in dieser Sitzung sichtbar.";form.reset();setReviewRating(0)});


// Zielgruppen-Switcher: gleiche FIREWING-Seite, aber passende Bildwelt und Ansprache.
const audienceContent={
 sportler:{
  kicker:"ENERGY GUMMIES · FÜR SPORTLER",
  headline:'GIVE YOUR<br>BITE <em>WINGS.</em>',
  sub:'Mehr Energie für<br>deine nächste Performance.',
  heroImage:'assets/benefits-bmx.png',
  featureImage:'assets/benefits-bmx.png',
  featureAlt:'BMX-Fahrer springt mit seinem Fahrrad über eine Rampe',
  sectionKicker:'FÜR DEIN TRAINING',
  sectionTitle:'DEIN MOMENT.<br>DEINE PERFORMANCE.',
  sectionText:'Ob vor dem Training, zwischen zwei Sessions oder unterwegs zum nächsten Spot: FIREWING ist der fruchtige Energy-Gummy für deinen aktiven Alltag. Drei Sorten, handliches Format und die unverwechselbare Flügelform.',
  benefits:[['IMMER EINSATZBEREIT','Die handliche Packung passt in deine Sporttasche und begleitet dich vom Warm-up bis zum Cool-down.'],['DREI FRUCHTIGE SORTEN','Berry, Blueberry oder Tropical – finde deinen Flavor für die nächste Session.'],['DEIN WING-MOMENT','Die besondere Flügelform macht FIREWING zum auffälligen Begleiter für deinen aktiven Lifestyle.']],
  strip:['MEHR<br>PERFORMANCE','ENERGIE FÜR<br>DEIN TRAINING','BLEIB IN<br>BEWEGUNG','FRUCHTIGER<br>GESCHMACK','READY FÜR<br>DEINE SESSION'],
  storyIntro:'Für alle, die sich bewegen, Ziele setzen und immer wieder über sich hinauswachsen. Dein nächster Moment wartet.',
  story:[
   ['THE BEGINNING','JEDER HAT<br>DIESEN <em>EINEN</em><br>MOMENT.','Wenn du losfährst, den ersten Schritt machst oder eine neue Herausforderung annimmst. Genau dafür schlägt dein Sportlerherz.'],
   ['THE IDEA','ENERGIE<br>FÜR DEINE <em>SESSION.</em>','Ein unkomplizierter, fruchtiger Begleiter für aktive Tage – klein im Format und gemacht für deinen bewegten Alltag.'],
   ['THE PRODUCT','DREI SORTEN.<br>EIN KLARES <em>ZIEL.</em>','Berry, Blueberry und Tropical bringen Abwechslung in deine Snackpause. Und die Flügelform macht FIREWING unverwechselbar.'],
   ['THE MINDSET','PUSH YOUR<br>OWN <em>LIMITS.</em>','Auf dem Bike, im Gym oder draußen auf dem Trail: Finde deinen Rhythmus und mach deinen Moment zu deinem eigenen.']
  ],
  storyImages:['assets/benefits-bmx.png','assets/mtb-action.png','assets/realistic-red-wing-gummy.png','assets/trail-runner.png'],
  galleryKicker:'CHASE THE MOMENT',galleryTitle:'BUILT FOR<br>YOUR NEXT <em>SESSION.</em>',galleryText:'Für Training, Wettkampf und aktive Tage –<br>nimm deinen FIREWING-Moment mit.',
  galleryImages:['assets/benefits-bmx.png','assets/trail-runner.png'],galleryCaptions:[['01 / BMX SESSION','OWN YOUR<br>SESSION.'],['02 / TRAIL RUNNING','FIND YOUR<br>FLOW.']]
 },
 studenten:{
  kicker:'ENERGY GUMMIES · FÜR STUDENTEN',
  headline:'ENERGIE FÜR<br>DEIN <em>STUDIUM.</em>',
  sub:'Für lange Lerntage,<br>kreative Ideen und kleine Pausen.',
  heroImage:'assets/student-library.jpg',
  featureImage:'assets/students-study.png',
  featureAlt:'Studentin lernt konzentriert mit Kopfhörern am Laptop und macht Notizen',
  sectionKicker:'FÜR DEINEN STUDI-ALLTAG',
  sectionTitle:'LERNMODUS AN.<br>PAUSE AUCH.',
  sectionText:'Zwischen Vorlesung, Projektarbeit und Prüfungsphase bleibt wenig Zeit für große Pausen. FIREWING passt in deinen Uni-Rucksack und bringt einen fruchtigen Snackmoment in lange Tage am Campus oder in der Bib.',
  benefits:[['PASST IN DEINEN RUCKSACK','Die handliche Packung ist schnell verstaut – für deinen Uni-Tag, die Bibliothek oder den Weg zur nächsten Vorlesung.'],['SNACKPAUSE MIT AUSWAHL','Berry, Blueberry oder Tropical: Drei fruchtige Sorten sorgen für Abwechslung zwischen deinen Lern-Sessions.'],['KREATIVITÄT MIT FLÜGELN','Die besondere Flügelform macht FIREWING zum kleinen Hingucker auf deinem Schreibtisch.']],
  strip:['FÜR LANGE<br>LERNTAGE','KLEINE<br>PAUSEN','DREI FRUCHTIGE<br>SORTEN','PRAKTISCH FÜR<br>UNTERWEGS','CAMPUS<br>READY'],
  storyIntro:'Zwischen Deadlines, Vorlesungen und neuen Ideen: FIREWING ist für die kleinen Pausen mitten in deinem großen Studi-Alltag.',
  story:[
   ['THE BEGINNING','JEDER TAG<br>BEGINNT MIT<br>EINER <em>IDEE.</em>','Eine neue Vorlesung, ein kreatives Projekt oder die nächste Prüfung. Im Studium steckt jeder Tag voller Möglichkeiten.'],
   ['THE IDEA','KURZ<br>DURCHATMEN.<br><em>WEITERDENKEN.</em>','Manchmal braucht es einfach einen kleinen Break. FIREWING passt in deine Lernpause – fruchtig, handlich und unkompliziert.'],
   ['THE PRODUCT','DEIN FAVORIT<br>FÜR DIE <em>PAUSE.</em>','Drei Farben, drei fruchtige Sorten und eine besondere Flügelform. Finde den Flavor, der zu deinem Studi-Alltag passt.'],
   ['THE MINDSET','BIG IDEAS.<br>SMALL <em>BITES.</em>','Ob Bib, Campus oder WG-Küche: Mach deine Pause zu deinem Moment und starte mit frischem Kopf in den nächsten Abschnitt.']
  ],
  storyImages:['assets/student-study-desk.jpg','assets/students-study.png','assets/realistic-red-wing-gummy.png','assets/student-library.jpg'],
  galleryKicker:'CAMPUS LIFE',galleryTitle:'MADE FOR<br>YOUR <em>STUDY DAYS.</em>',galleryText:'Von der ersten Vorlesung bis zur letzten Lernsession –<br>FIREWING ist in deiner Pause dabei.',
  galleryImages:['assets/student-library.jpg','assets/student-study-desk.jpg'],galleryCaptions:[['01 / STUDY MODE','FOCUS YOUR<br>IDEAS.'],['02 / BREAK TIME','TAKE A<br>WING BREAK.']]
 },
 outdoor:{
  kicker:'ENERGY GUMMIES · FÜR OUTDOOR FANS',
  headline:'ENERGIE FÜR<br>DEIN NÄCHSTES <em>ABENTEUER.</em>',
  sub:'Für lange Trails, neue Wege<br>und alles dazwischen.',
  heroImage:'assets/alpine-hiker.png',
  featureImage:'assets/alpine-hiker-wide.jpg',
  featureAlt:'Wanderer auf einem alpinen Bergpfad mit weitem Blick auf die Gipfel',
  sectionKicker:'FÜR DRAUSSEN',
  sectionTitle:'RAUS AUS DEM<br>ALLTAG. REIN INS <em>ABENTEUER.</em>',
  sectionText:'Frische Luft, neue Wege und spontane Pläne: FIREWING passt in deinen Daypack und begleitet dich auf kleinen Auszeiten genauso wie auf großen Outdoor-Tagen. Drei fruchtige Sorten für deinen nächsten Zwischenstopp.',
  benefits:[['LEICHT ZU VERSTAUNEN','Die handliche Packung passt in deinen Rucksack und ist bereit für den nächsten Zwischenstopp.'],['DREI SORTEN FÜR UNTERWEGS','Berry, Blueberry oder Tropical – wähle deinen Flavor für den nächsten Weg nach draußen.'],['DEIN BEGLEITER DRAUSSEN','Die besondere Flügelform und das kompakte Format passen zu deinem aktiven Outdoor-Lifestyle.']],
  strip:['RAUS IN DIE<br>NATUR','NEUE WEGE<br>ENTDECKEN','IMMER<br>DABEI','DREI FRUCHTIGE<br>SORTEN','DEIN NÄCHSTES<br>ABENTEUER'],
  storyIntro:'Für alle, die lieber draußen sind, neue Wege entdecken und aus freien Tagen kleine Abenteuer machen.',
  story:[
   ['THE BEGINNING','DAS BESTE<br>LIEGT OFT<br><em>DRAUSSEN.</em>','Der erste Schritt auf dem Trail, der Blick vom Gipfel oder der Weg, den du noch nie gegangen bist. Genau dort beginnt dein Abenteuer.'],
   ['THE IDEA','PACK EIN.<br>GEH LOS.<br><em>ENTDECKE MEHR.</em>','Für unterwegs braucht es Dinge, die unkompliziert sind. FIREWING passt in deinen Daypack und in deine nächste Snackpause.'],
   ['THE PRODUCT','DREI FLAVORS.<br>UNENDLICH VIELE<br><em>WEGE.</em>','Berry, Blueberry und Tropical bringen fruchtige Abwechslung in deinen Rucksack. Die Flügelform macht deinen Snack zum Hingucker.'],
   ['THE MINDSET','FIND YOUR<br>OWN <em>ADVENTURE.</em>','Ob Wanderweg, Bergtour oder spontaner Ausflug: Geh raus, entdecke Neues und mach deinen Moment zu deinem eigenen.']
  ],
  storyImages:['assets/outdoor-ridge-sunrise.jpg','assets/alpine-hiker-wide.jpg','assets/realistic-red-wing-gummy.png','assets/alpine-hiker.png'],
  galleryKicker:'GO OUTSIDE',galleryTitle:'TAKE THE<br>SCENIC <em>ROUTE.</em>',galleryText:'Neue Wege, frische Luft und kleine Pausen –<br>nimm FIREWING mit nach draußen.',
  galleryImages:['assets/outdoor-ridge-sunrise.jpg','assets/alpine-hiker-wide.jpg','assets/outdoor-camping.png'],galleryCaptions:[['01 / HIKING','OWN THE<br>TRAIL.'],['02 / ALPINE VIEWS','FIND YOUR<br>WILD.'],['03 / CAMPING','STAY FOR<br>THE VIEW.']]
 }
};
function setAudience(key){
 const data=audienceContent[key]||audienceContent.sportler;
 document.body.dataset.audience=key;
 document.querySelectorAll('[data-audience]').forEach(button=>{const active=button.dataset.audience===key;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));});
 const put=(selector,value)=>{const el=document.querySelector(selector);if(el)el.innerHTML=value;};
 put('#audienceKicker',data.kicker);put('#audienceHeadline',data.headline);put('#audienceSub',data.sub);
 put('#audienceSectionKicker',data.sectionKicker);put('#audienceSectionTitle',data.sectionTitle);put('#audienceSectionText',data.sectionText);
 put('#audienceStoryIntro',data.storyIntro);put('#audienceGalleryKicker',data.galleryKicker);put('#audienceGalleryTitle',data.galleryTitle);put('#audienceGalleryText',data.galleryText);
 const hero=document.querySelector('.hero');hero.style.backgroundImage=`linear-gradient(90deg,rgba(2,13,25,.88),rgba(2,13,25,.55) 55%,rgba(2,13,25,.38)),linear-gradient(180deg,rgba(3,17,31,.18),rgba(3,17,31,.72)),url("${data.heroImage}")`;
 const feature=document.querySelector('#audienceFeatureImage');feature.src=data.featureImage;feature.alt=data.featureAlt;
 document.querySelectorAll('[data-benefit]').forEach((el,i)=>el.innerHTML=data.strip[i]);
 document.querySelectorAll('[data-benefit-title]').forEach((el,i)=>el.textContent=data.benefits[i][0]);
 document.querySelectorAll('[data-benefit-text]').forEach((el,i)=>el.textContent=data.benefits[i][1]);
 document.querySelectorAll('[data-story-image]').forEach((el,i)=>{el.src=data.storyImages[i];el.alt=`${key} – FIREWING ${data.story[i][0].toLowerCase()}`;});
 document.querySelectorAll('[data-story-kicker]').forEach((el,i)=>el.textContent=data.story[i][0]);
 document.querySelectorAll('[data-story-heading]').forEach((el,i)=>el.innerHTML=data.story[i][1]);
 document.querySelectorAll('[data-story-text]').forEach((el,i)=>el.textContent=data.story[i][2]);
 document.querySelectorAll('.action-photo img').forEach((el,i)=>{const figure=el.closest('.action-photo');const hasImage=Boolean(data.galleryImages[i]);if(figure)figure.hidden=!hasImage;if(hasImage){el.src=data.galleryImages[i];el.alt=`${data.galleryCaptions[i][0]} – FIREWING ${key}`;}});
 const galleryGrid=document.querySelector('.action-gallery-grid');galleryGrid?.classList.toggle('has-three',data.galleryImages.length>2);
 document.querySelectorAll('.action-photo figcaption').forEach((el,i)=>{el.innerHTML=`<span>${data.galleryCaptions[i][0]}</span><strong>${data.galleryCaptions[i][1]}</strong>`;});
}
document.querySelectorAll('.audience-option').forEach(button=>button.addEventListener('click',()=>setAudience(button.dataset.audience)));
setAudience('sportler');
