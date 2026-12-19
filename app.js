{
const SELLER_WA = '6282110233053';
const CUR = {IDR:[1,'id-ID'],USD:[18420.78,'en-US'],EUR:[19650.14,'de-DE'],SGD:[14146.39,'en-SG'],MYR:[4401.94,'ms-MY'],JPY:[113.852,'ja-JP']}; // kurs pasar 19 Des 2026 (fawazahmed0/currency-api)
const PER = 24;

const CATS = {all:{id:'Semua',en:'All'},hw:{id:'Hot Wheels',en:'Hot Wheels'},mb:{id:'Matchbox',en:'Matchbox'},ot:{id:'Lainnya',en:'Other'},pk:{id:'Kartu Pokémon',en:'Pokémon cards'},prem:{id:'Premium',en:'Premium'},th:{id:'Treasure Hunt',en:'Treasure Hunt'}};
const COND = {aman:{id:'Bubble aman',en:'Bubble intact',c:'good'},crack:{id:'Bubble crack',en:'Cracked bubble',c:'bad'},penyok:{id:'Bubble penyok',en:'Dented bubble',c:'bad'},segel:{id:'Segel',en:'Sealed',c:'good'}};
const SORT = {new:{id:'Terbaru',en:'Newest'},lo:{id:'Termurah',en:'Lowest price'},hi:{id:'Termahal',en:'Highest price'},az:{id:'Nama A–Z',en:'Name A–Z'}};
const STEPS = {
 id:[['Pilih model','Cari dan saring menurut merek, seri, atau kondisi. Harga tampil dalam mata uang Anda.'],['Isi alamat','Nama, kontak, dan alamat tujuan di negara mana pun.'],['Konfirmasi via WhatsApp','Kami cek stok dan ongkir sesuai tarif resmi kurir, lalu kirim total dan cara bayar.'],['Lacak paket','Nomor resi dikirim begitu paket berangkat.']],
 en:[['Pick your models','Search and filter by brand, series or condition. Prices show in your currency.'],['Enter your address','Name, contact and delivery address in any country.'],['Confirm on WhatsApp','We check stock and the courier’s official rate, then send the total and payment details.'],['Track your parcel','You get a tracking number once it ships.']]
};
const FAQ = {
 id:[['Bagaimana saya tahu kondisi kartunya?','Setiap produk punya beberapa foto unit asli dan keterangan kondisi (misalnya card not mint, bubble aman atau crack). Perhatikan foto dengan teliti sebelum memesan.'],['Bagaimana pengemasannya?','Harga sudah termasuk kemasan kardus dan bubble wrap.'],['Berapa lama pengiriman?','Tergantung kurir dan tujuan. Estimasi waktu dari kurir kami sampaikan bersama ongkir saat konfirmasi.'],['Bagaimana cara membayar?','Setelah pesanan dikonfirmasi lewat WhatsApp, kami kirim rekening bank atau tautan pembayaran.'],['Apakah ada bea masuk?','Bea dan pajak impor ditetapkan negara tujuan dan dibayar penerima.']],
 en:[['How do I know the card condition?','Every listing has several photos of the actual unit and a condition note (for example card not mint, bubble intact or cracked). Check the photos carefully before ordering.'],['How is it packed?','Prices include a cardboard box and bubble wrap.'],['How long does shipping take?','It depends on the courier and destination. We share the courier’s delivery estimate together with the shipping cost when we confirm.'],['How do I pay?','Once your order is confirmed on WhatsApp we send bank details or a payment link.'],['Will I pay import duty?','Duties and taxes are set by your country and paid by the recipient.']]
};
const EN = {nRev:'Reviews',rvTitle:'Customer reviews',rvSub:'We also sell on Shopee. Read genuine ratings from buyers on our store page.',rvShopee:'See ratings on Shopee',rvWeb:'From website buyers',rvFormT:'Write a review',rvFormSub:'Received an order from this website? Your review is sent to us on WhatsApp and appears here after we check it.',rvRate:'Rating',rvName:'Name (initials are fine)',rvProd:'Product purchased',rvText:'Review',rvSend:'Send via WhatsApp',rvOpen:'Open WhatsApp to send your review',rvNone:'No reviews from website buyers yet.',rvMsg:'Review for Naofelis Garage',nShop:'Products',nHow:'How to buy',nShip:'Shipping',cart:'Cart',hTitle:'Hot Wheels diecast for collectors, shipped worldwide',hSub:'Mainline, premium and treasure hunts. Real photos of every unit, prices in your currency, shipping at the courier’s official rate, orders confirmed on WhatsApp.',hBtn:'Shop now',hBtn2:'Shipping info',f1:'Ships worldwide',f2:'Prices in 6 currencies',f3:'Confirm on WhatsApp',f4:'Packed with box and bubble wrap',sTitle:'Ready to ship',hwTitle:'Buy from any country in four steps',shTitle:'Shipping at the courier’s official rate',shSub:'Parcels ship from Depok, Indonesia. After you place an order we check the courier’s official rate to your address and send you the total on WhatsApp. You only pay once you agree.',shNote:'We add nothing on top of the courier’s rate.',kJne:'For destinations across Indonesia. Check rates from Depok yourself on JNE’s official site.',kJnt:'For destinations across Indonesia. Check rates from Depok yourself on J&T’s official site.',kIntT:'International',kInt:'International shipping is quoted per order based on destination country and parcel weight, then confirmed on WhatsApp.',kIntO:'International courier (outside Indonesia)',abTitle:'From a collector’s garage, for collectors',ab1:'Every listing shows photos of the exact unit you will receive, so you can judge the card and car yourself. Parcels are packed with a box and bubble wrap and sent with tracking.',ab2:'Looking for a model that isn’t listed? Send us the name or a photo on WhatsApp and we will help you find it.',ft:'1:64 diecast for collectors worldwide.',tm:'Hot Wheels and Matchbox are trademarks of Mattel, Inc. Naofelis Garage is an independent seller and is not affiliated with Mattel.',ftPay:'Payment: bank transfer, PayPal or card (arranged after confirmation).',ftRate:'Payment is in Indonesian Rupiah. Other currencies use the market rate of 19 December 2026 and are shown for reference.',close:'Close',coTitle:'Delivery details',nm:'Full name',ct:'Contact (WhatsApp or email)',ad:'Full address',nt:'Note (optional)',order:'Place order',dnTitle:'Your order is ready to send',dnSub:'Send this summary to us on WhatsApp, or copy it and email it.',wa:'Open WhatsApp',copy:'Copy',variant:'Choose variant',condT:'Condition & notes',promoT:'Promo:',promo:'Buy any 5 Hot Wheels, get 1 random Hot Wheels free. Applies to every product.',
 add:'Add to cart',addS:'Add',sub:'Subtotal',shipL:'Shipping',tot:'Total (excl. shipping)',shipNote:'Shipping is calculated from the courier’s official rate and confirmed on WhatsApp before you pay.',shipWait:'awaiting official courier rate',kurL:'Courier',emptyC:'Your cart is empty.',noRes:'No products match.',days:'days',added:'Added to cart',copied:'Copied',search:'Search model or series…',orderH:'New order — Naofelis Garage',stock:'In stock',max:'Stock limit reached',shopee:'Shopee price',prev:'Previous',next:'Next',page:'Page',allCond:'All conditions',note:n=>`${n} products ready to ship. Diecast is up to 25% cheaper than our Shopee store (from Rp20,000). Pokémon cards follow our Shopee price.`,found:n=>`${n} products`,loading:'Loading products…',photo:'Photo',bonus:n=>`Promo bonus: ${n} random Hot Wheels`,free:'Free',more:n=>`Add ${n} more to get 1 random Hot Wheels free`};
const ID = {rvNone:'Belum ada ulasan dari pembeli website.',rvMsg:'Ulasan untuk Naofelis Garage',add:'Tambah ke keranjang',addS:'Tambah',sub:'Subtotal',shipL:'Ongkir',tot:'Total (belum termasuk ongkir)',shipNote:'Ongkir dihitung dari tarif resmi kurir dan dikonfirmasi lewat WhatsApp sebelum Anda bayar.',shipWait:'menunggu tarif resmi kurir',emptyC:'Keranjang masih kosong.',noRes:'Tidak ada produk yang cocok.',days:'hari',added:'Masuk keranjang',copied:'Tersalin',search:'Cari model atau seri…',orderH:'Pesanan baru — Naofelis Garage',stock:'Stok',max:'Stok sudah maksimal',shopee:'Harga Shopee',prev:'Sebelumnya',next:'Berikutnya',page:'Hal.',allCond:'Semua kondisi',note:n=>`${n.toLocaleString('id-ID')} produk siap kirim. Diecast hingga 25% lebih murah dari toko Shopee kami (mulai Rp20.000). Kartu Pokémon mengikuti harga Shopee.`,found:n=>`${n.toLocaleString('id-ID')} produk`,loading:'Memuat produk…',photo:'Foto',bonus:n=>`Bonus promo: ${n} Hot Wheels random`,free:'Gratis',more:n=>`Tambah ${n} lagi untuk dapat 1 Hot Wheels random gratis`};
document.querySelectorAll('[data-i]').forEach(e=>{ID[e.dataset.i]??=e.textContent});
const T = {id:ID,en:EN};

const $ = s=>document.querySelector(s);
const esc = s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let P = [], byId = {};
let st = {lang:'id',cur:'IDR',cart:{},cat:'all',q:'',cond:'',sort:'new',pg:0,dest:'ID',kg:1,form:{}};
try{const s=JSON.parse(localStorage.getItem('ng-state')||'{}');Object.assign(st,s)}catch(e){}
const t = k=>T[st.lang][k]??ID[k]??k;
const money = idr=>{const [r,loc]=CUR[st.cur];return new Intl.NumberFormat(loc,{style:'currency',currency:st.cur,maximumFractionDigits:st.cur==='IDR'||st.cur==='JPY'?0:2}).format(idr/r)};
const save = ()=>{try{localStorage.setItem('ng-state',JSON.stringify({lang:st.lang,cur:st.cur,cart:st.cart,dest:st.dest}))}catch(e){}};

// image packs
const covers = {}, coverReq = {}, gal = {}, galReq = {};
const getCovers = n=>coverReq[n] ??= fetch(`c/${n}.json`).then(r=>r.json()).then(d=>{Object.assign(covers,d);fillCovers()}).catch(()=>{delete coverReq[n]});
const getGal = n=>galReq[n] ??= fetch(`g/${n}.json`).then(r=>r.json()).then(d=>Object.assign(gal,d)).catch(()=>{delete galReq[n]});
const fillCovers = ()=>document.querySelectorAll('img[data-c]').forEach(im=>{const b=covers[im.dataset.c];if(b){im.src='data:image/webp;base64,'+b;im.removeAttribute('data-c')}});

const tagHtml = p=>{const c=COND[p.c];return c?`<span class="tag ${c.c}">${c[st.lang]}</span>`:''};

const renderStatic = ()=>{
 document.documentElement.lang = st.lang;
 document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));
 $('#q').placeholder = t('search');
 $('#steps').innerHTML = STEPS[st.lang].map((s,i)=>`<div class="step"><strong>${i+1}</strong><h3>${s[0]}</h3><p class="muted">${s[1]}</p></div>`).join('');
 $('#faqs').innerHTML = FAQ[st.lang].map(f=>`<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('');
 $('#cats').innerHTML = Object.entries(CATS).map(([k,v])=>`<button class="chip" data-cat="${k}" aria-pressed="${st.cat===k}">${v[st.lang]}</button>`).join('');
 $('#sort').innerHTML = Object.entries(SORT).map(([k,v])=>`<option value="${k}">${v[st.lang]}</option>`).join(''); $('#sort').value=st.sort;
 $('#cond').innerHTML = `<option value="">${t('allCond')}</option>`+Object.entries(COND).map(([k,v])=>`<option value="${k}">${v[st.lang]}</option>`).join(''); $('#cond').value=st.cond;
 if(P.length) $('#sNote').textContent = t('note')(P.length);
};
const filtered = ()=>{
 const q = st.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
 let l = P.filter(p=>(st.cat==='all'||p.b===st.cat||p.t.includes(st.cat))&&(!st.cond||p.c===st.cond)&&q.every(w=>p._s.includes(w)));
 if(st.sort==='lo') l=[...l].sort((a,b)=>a.p-b.p);
 if(st.sort==='hi') l=[...l].sort((a,b)=>b.p-a.p);
 if(st.sort==='az') l=[...l].sort((a,b)=>a.n.localeCompare(b.n));
 return l;
};
const renderGrid = ()=>{
 if(!P.length) return;
 const l = filtered(), pages = Math.max(1,Math.ceil(l.length/PER));
 st.pg = Math.min(st.pg,pages-1);
 const view = l.slice(st.pg*PER,st.pg*PER+PER);
 $('#grid').innerHTML = view.length ? view.map(p=>`<article class="card"><button class="open" data-open="${esc(p.i)}" aria-label="${esc(p.n)}"><img class="pic" alt="" data-c="${esc(p.i)}" width="220" height="220"></button><div class="body"><span>${tagHtml(p)}</span><h3>${esc(p.n)}</h3><div><span class="price">${money(p.p)}</span><br>${p.p<p.o?`<s class="muted">${money(p.o)}</s>`:'&nbsp;'}</div><div class="row" style="padding-top:6px"><button class="btn" style="width:100%" data-${p.v?'open':'add'}="${esc(p.i)}">${t('addS')}</button></div></div></article>`).join('') : `<p class="empty">${t('noRes')}</p>`;
 [...new Set(view.map(p=>p.cp))].forEach(getCovers); fillCovers();
 $('#pager').innerHTML = pages>1 ? `<button class="btn alt" data-pg="${st.pg-1}" ${st.pg?'':'disabled'}>${t('prev')}</button><span>${t('page')} ${st.pg+1} / ${pages} · ${t('found')(l.length)}</span><button class="btn alt" data-pg="${st.pg+1}" ${st.pg<pages-1?'':'disabled'}>${t('next')}</button>` : `<span class="muted">${t('found')(l.length)}</span>`;
};
// cart key: id or id|variantIndex
const line = key=>{const [id,vi]=key.split('|'),p=byId[id];if(!p)return null;const v=p.v&&vi!==undefined?p.v[+vi]:null;return {p,v,price:v?v[1]:p.p,max:v?v[2]:p.s,name:p.n+(v?` (${v[0]})`:'')}};
const cartInfo = ()=>{
 const rows = Object.entries(st.cart).map(([k,q])=>({k,q,l:line(k)})).filter(r=>r.l&&r.q>0);
 const sub = rows.reduce((a,r)=>a+r.l.price*r.q,0), n = rows.reduce((a,r)=>a+r.q,0);
 return {rows,sub,n,free:Math.floor(n/5)};
};
const renderCart = ()=>{
 if(!P.length) return;
 const c = cartInfo();
 $('#count').textContent = c.n;
 $('#items').innerHTML = c.rows.length ? c.rows.map(r=>`<div class="item"><img alt="" data-c="${esc(r.l.p.i)}" style="width:56px;height:56px;object-fit:cover;border-radius:8px;background:var(--line)"><div><strong style="font-size:15px">${esc(r.l.name)}</strong><div class="muted" style="font-size:14px">${money(r.l.price)}</div></div><div class="qty"><button data-q="${esc(r.k)}" data-d="-1" aria-label="-">−</button><span style="min-width:22px;text-align:center">${r.q}</span><button data-q="${esc(r.k)}" data-d="1" aria-label="+">+</button></div></div>`).join('') : `<p class="empty">${t('emptyC')}</p>`;
 c.rows.forEach(r=>getCovers(r.l.p.cp)); fillCovers();
 $('#totals').innerHTML = c.rows.length ? `<div style="margin-top:12px"><div class="sum"><span>${t('sub')}</span><span>${money(c.sub)}</span></div>${c.free?`<div class="sum" style="color:var(--red);font-weight:700"><span>${t('bonus')(c.free)}</span><span>${t('free')}</span></div>`:`<div class="sum muted" style="font-size:14px"><span>${t('more')(5-c.n%5)}</span></div>`}<div class="sum tot"><span>${t('tot')}</span><span>${money(c.sub)}</span></div><div class="sum muted" style="font-size:14px"><span>${t('shipNote')}</span></div></div>` : '';
 $('#co').style.display = c.rows.length ? '' : 'none';
};

const all = ()=>{renderStatic();renderGrid();renderCart();renderRv();if(cur)openP(cur.i,true);save()};

const toast = m=>{const e=$('#toast');e.textContent=m;e.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('show'),1600)};
const open = v=>document.body.classList.toggle('open',v);
const addKey = k=>{const l=line(k);if(!l)return;const q=st.cart[k]||0;if(q>=l.max){toast(t('max'));return}st.cart[k]=q+1;renderCart();save();toast(t('added'))};

// product detail
let cur = null;
const showGal = p=>{
 const imgs = gal[p.i];
 $('#track').innerHTML = imgs ? imgs.map((b,i)=>`<img alt="${esc(p.n)} — ${t('photo')} ${i+1}" src="data:image/webp;base64,${b}">`).join('') : `<p class="empty" style="flex:0 0 100%">${t('loading')}</p>`;
 $('#track').scrollLeft = 0; dots();
};
const dots = ()=>{const tr=$('#track'),n=tr.children.length,i=Math.round(tr.scrollLeft/(tr.clientWidth||1));$('#dots').textContent=n>1?`${i+1} / ${n}`:'';$('#gPrev').hidden=$('#gNext').hidden=n<2};
const updPrice = ()=>{
 const p=cur, vi=$('#mVar').value, v=p.v?p.v[+vi]:null;
 $('#mPrice').textContent = money(v?v[1]:p.p);
 $('#mOld').textContent = !v&&p.p<p.o?`${t('shopee')} ${money(p.o)}`:'';
 $('#mStock').textContent = `${t('stock')}: ${v?v[2]:p.s}`;
};
const openP = (id,keep)=>{
 const p = byId[id]; if(!p) return; cur = p;
 const m=$('#modal');
 $('#mName').textContent = p.n;
 $('#mTags').innerHTML = tagHtml(p)+' '+[CATS[p.b],...p.t.map(x=>CATS[x])].map(c=>`<span class="tag">${c[st.lang]}</span>`).join(' ');
 $('#mDesc').textContent = p.d;
 $('#mVarW').hidden = !p.v;
 const old = $('#mVar').value;
 $('#mVar').innerHTML = p.v ? p.v.map((v,i)=>`<option value="${i}">${esc(v[0])} — ${money(v[1])}</option>`).join('') : '';
 if(keep&&old) $('#mVar').value = old;
 updPrice();
 if(!keep){showGal(p);m.hidden=false;$('#mClose').focus();if(!gal[p.i])getGal(p.g).then(()=>{if(cur===p)showGal(p)})}
};
const closeP = ()=>{$('#modal').hidden=true;cur=null};

$('#cur').innerHTML = Object.keys(CUR).map(k=>`<option>${k}</option>`).join('');
$('#lang').onchange = e=>{st.lang=e.target.value;all()};
$('#cur').onchange = e=>{st.cur=e.target.value;all()};
$('#q').oninput = e=>{st.q=e.target.value;st.pg=0;renderGrid()};
$('#sort').onchange = e=>{st.sort=e.target.value;st.pg=0;renderGrid()};
$('#cond').onchange = e=>{st.cond=e.target.value;st.pg=0;renderGrid()};
$('#cats').onclick = e=>{const b=e.target.closest('[data-cat]');if(b){st.cat=b.dataset.cat;st.pg=0;renderStatic();renderGrid()}};
$('#pager').onclick = e=>{const b=e.target.closest('[data-pg]');if(b&&!b.disabled){st.pg=+b.dataset.pg;renderGrid();$('#shop').scrollIntoView()}};
$('#grid').onclick = e=>{const o=e.target.closest('[data-open]'),a=e.target.closest('[data-add]');if(a)addKey(a.dataset.add);else if(o)openP(o.dataset.open)};
$('#mVar').onchange = updPrice;
$('#mAdd').onclick = ()=>{if(cur)addKey(cur.v?`${cur.i}|${$('#mVar').value}`:cur.i)};
$('#mClose').onclick = closeP;
$('#modal').onclick = e=>{if(e.target.id==='modal')closeP()};
$('#track').addEventListener('scroll',dots,{passive:true});
const step = d=>{const tr=$('#track');tr.scrollTo({left:tr.scrollLeft+d*tr.clientWidth,behavior:'smooth'})};
$('#gPrev').onclick = ()=>step(-1); $('#gNext').onclick = ()=>step(1);
$('#items').onclick = e=>{const b=e.target.closest('[data-q]');if(!b)return;const k=b.dataset.q,l=line(k);if(+b.dataset.d>0)return addKey(k);st.cart[k]=Math.max(0,(st.cart[k]||0)-1);if(!st.cart[k])delete st.cart[k];renderCart();save()};
$('#openCart').onclick = ()=>{$('#done').style.display='none';open(true)};
$('#closeCart').onclick = $('#shade').onclick = ()=>open(false);
addEventListener('keydown',e=>{if(e.key==='Escape'){closeP();open(false)}if(cur&&e.key==='ArrowRight')step(1);if(cur&&e.key==='ArrowLeft')step(-1)});
['nm','ct','ad','kurir','nt'].forEach(id=>$('#'+id).addEventListener('input',e=>st.form[id]=e.target.value));

$('#co').onsubmit = e=>{
 e.preventDefault();
 const c = cartInfo(), f = id=>$('#'+id).value.trim();
 const txt = [t('orderH'),'',
  ...c.rows.map(r=>`• ${r.l.name} × ${r.q} = ${money(r.l.price*r.q)}  [#${r.l.p.i}]`),'',
  `${t('sub')}: ${money(c.sub)}`,...(c.free?[`${t('bonus')(c.free)} (${t('free')})`]:[]),`${t('tot')}: ${money(c.sub)}`,`${t('kurL')}: ${$('#kurir').selectedOptions[0].textContent}`,`${t('shipL')}: ${t('shipWait')}`,'',
  `${t('nm')}: ${f('nm')}`,`${t('ct')}: ${f('ct')}`,`${t('ad')}: ${f('ad')}`, f('nt')?`${t('nt')}: ${f('nt')}`:''].filter((l,i,a)=>l!==''||a[i-1]!=='').join('\n');
 $('#sumTxt').textContent = txt;
 $('#wa').href = `https://wa.me/${SELLER_WA}?text=${encodeURIComponent(txt)}`;
 $('#done').style.display = 'block';
 $('#done').scrollIntoView({behavior:'smooth',block:'start'});
};
$('#copy').onclick = async()=>{try{await navigator.clipboard.writeText($('#sumTxt').textContent);toast(t('copied'))}catch(e){toast('Ctrl+C')}};

addEventListener('claude:export',e=>e.detail.setRows('#grid',filtered().map(p=>({Produk:p.n,Harga:money(p.p),'Harga Shopee':money(p.o),Kondisi:COND[p.c]?.[st.lang]||'',Stok:p.s,Keterangan:p.d}))));

let RV = [];
const renderRv = ()=>{$('#rvList').innerHTML = RV.length ? RV.map(r=>`<div class="rv"><b aria-label="${r.r}/5">${'★'.repeat(r.r)}</b> <strong>${esc(r.n)}</strong>${r.p?` · <span class="muted">${esc(r.p)}</span>`:''}${r.d?` · <span class="muted">${esc(r.d)}</span>`:''}<p style="margin:6px 0 0">${esc(r.t)}</p></div>`).join('') : `<p class="muted">${t('rvNone')}</p>`};
fetch('reviews.json',{cache:'no-cache'}).then(r=>r.ok?r.json():[]).then(d=>{RV=Array.isArray(d)?d:[];renderRv()}).catch(()=>renderRv());
$('#rvForm').onsubmit = e=>{
 e.preventDefault();
 const r=document.querySelector('input[name=rvR]:checked')?.value||5, txt=[t('rvMsg'),'',`${t('rvRate')}: ${'★'.repeat(+r)} (${r}/5)`,`${t('rvName')}: ${$('#rvN').value.trim()}`,$('#rvP').value.trim()?`${t('rvProd')}: ${$('#rvP').value.trim()}`:'',`${t('rvText')}: ${$('#rvT').value.trim()}`].filter(Boolean).join('\n');
 $('#rvWa').href=`https://wa.me/${SELLER_WA}?text=${encodeURIComponent(txt)}`; $('#rvDone').hidden=false; $('#rvWa').focus();
};

const start = d=>{
 if(d&&d.cart) Object.assign(st,d);
 $('#lang').value=st.lang;$('#cur').value=st.cur;$('#q').value=st.q;
 Object.entries(st.form||{}).forEach(([k,v])=>{const el=$('#'+k);if(el)el.value=v});
 renderStatic();
 fetch('products.json',{cache:'no-cache'}).then(r=>r.json()).then(d=>{
  P = d; P.forEach(p=>{byId[p.i]=p;p._s=(p.n+' '+p.d).toLowerCase()});
  for(const k in st.cart) if(!line(k)) delete st.cart[k];
  all();
 }).catch(()=>{$('#grid').innerHTML=`<p class="empty">Gagal memuat produk. Muat ulang halaman.</p>`});
};
window.claude?.hot?.snapshot(()=>({...st,form:st.form}));
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data??{});
}
