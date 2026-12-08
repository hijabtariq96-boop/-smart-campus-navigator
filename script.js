let data,map,line,markers={},cat='All Locations';
const $=id=>document.getElementById(id),NC='Not confirmed yet';
function km(a,b){const R=6371,r=x=>x*Math.PI/180,dl=r(b.lat-a.lat),dn=r(b.lng-a.lng);
 const h=Math.sin(dl/2)**2+Math.cos(r(a.lat))*Math.cos(r(b.lat))*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(h));}
function details(l){const f=(k,v)=>v?`<br><b>${k}:</b> ${v}`:'';
 return `<b>${l.name}</b><br><small>${l.category}</small>${f('Building',l.building||NC)}${l.total_rooms?f('Total rooms',l.total_rooms):''}${l.ground_floor!==undefined?f('Ground floor',l.ground_floor||NC):''}${l.first_floor!==undefined?f('First floor',l.first_floor||NC):''}${l.offices?f('Offices',l.offices):''}${l.note?f('Note',l.note):''}<img src="${l.image}" alt="${l.name}">`;}
function show(id){$('to').value=id;route();location.hash='#route';}
function route(){const a=data.locations.find(x=>x.id==$('from').value),b=data.locations.find(x=>x.id==$('to').value);
 if(!b){$('result').textContent='Select a destination.';return;}
 let t='';if(a&&a.id!==b.id){const d=km(a,b)*1000;t=`<b>${a.name} → ${b.name}</b><br>Approx. ${Math.round(d)} m, about ${Math.max(1,Math.round(d/80))} min walk (straight-line estimate).<hr>`;
  if(line)map.removeLayer(line);line=L.polyline([[a.lat,a.lng],[b.lat,b.lng]],{color:'#0b1f3f',weight:4,dashArray:'8'}).addTo(map);map.fitBounds(line.getBounds(),{padding:[40,40]});}
 else map.setView([b.lat,b.lng],18);
 markers[b.id].openPopup();$('result').innerHTML=t+details(b);}
function cards(){const q=$('q').value.toLowerCase(),rows=data.locations.filter(l=>(cat==='All Locations'||l.category===cat)&&JSON.stringify(l).toLowerCase().includes(q));
 $('cards').innerHTML=rows.map(l=>`<div class="loc" onclick="show(${l.id})"><img src="${l.image}" alt="${l.name}" loading="lazy"><div><span class="tag">${l.category}</span><h3>${l.name}</h3><p>${l.description}</p></div></div>`).join('')||'<p>No locations found.</p>';}
fetch('campus-data.json').then(r=>r.json()).then(d=>{data=d;const L_=d.locations,cats=['All Locations',...new Set(L_.map(l=>l.category))];
 $('stats').innerHTML=[[L_.length,'Mapped Locations'],[L_.filter(l=>l.category==='Academic Departments').length,'Departments'],[L_.filter(l=>l.category==='Student Facilities').length,'Student Facilities'],[L_.reduce((s,l)=>s+(l.total_rooms||0),0),'Department Rooms']].map(x=>`<div class="stat"><b>${x[0]}</b><span>${x[1]}</span></div>`).join('');
 const opts='<option value="">Select location</option>'+L_.map(l=>`<option value="${l.id}">${l.name}</option>`).join('');$('from').innerHTML=opts;$('to').innerHTML=opts;
 map=L.map('map').setView(d.center,17);L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; OpenStreetMap contributors'}).addTo(map);
 L_.forEach(l=>markers[l.id]=L.marker([l.lat,l.lng]).addTo(map).bindPopup(`<b>${l.name}</b>`).on('click',()=>show(l.id)));
 $('chips').innerHTML=cats.map(c=>`<span class="chip${c===cat?' on':''}">${c}</span>`).join('');
 $('chips').onclick=e=>{if(e.target.className.includes('chip')){cat=e.target.textContent;[...$('chips').children].forEach(c=>c.classList.toggle('on',c.textContent===cat));cards();}};
 $('q').oninput=cards;$('go').onclick=route;$('reset').onclick=()=>{$('from').value=$('to').value='';if(line)map.removeLayer(line);map.setView(d.center,17);$('result').textContent='Select two locations to begin.';};cards();
}).catch(()=>{$('cards').innerHTML='<p>Could not load campus-data.json. Open the site through GitHub Pages or a local web server.</p>';});
