const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)],cards=all('article'),pop=$('dialog');
let index=0,deck=cards;
function zoom(card){
 index=deck.indexOf(card);
 const im=card.querySelector('img');
 $('dialog img').src=im.src;$('dialog img').alt=im.alt;
 $('#modalName').textContent=card.querySelector('h3').textContent;
 $('.count').textContent=String(index+1).padStart(2,'0')+' / '+deck.length;
 $('dialog p').textContent=card.querySelector('p').textContent;
 const choices=pop.querySelector('.choices');
 choices.replaceChildren();
 card.querySelectorAll('a.get').forEach(source=>{
  const a=source.cloneNode(true);a.className='btn';a.textContent='↓ '+source.querySelector('span').textContent;choices.append(a)
 });
 if(!pop.open)pop.showModal();
 pop.scrollTop=0
}
function move(n){zoom(deck[(index+n+deck.length)%deck.length])}
$('#enlarge').onclick=()=>{deck=cards;zoom(cards[0])};
$('#prev').onclick=()=>move(-1);$('#next').onclick=()=>move(1);
pop.onkeydown=e=>{if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)};
let startX=0,startY=0;
$('.visual').addEventListener('touchstart',e=>{startX=e.touches[0].clientX;startY=e.touches[0].clientY},{passive:true});
$('.visual').addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY;if(Math.abs(dx)>Math.max(45,Math.abs(dy)))move(dx<0?1:-1)},{passive:true});
cards.forEach(card=>card.querySelector('.art').onclick=()=>{deck=cards.filter(c=>!c.hidden);zoom(card)});
$('#close').onclick=()=>pop.close();
pop.onclick=e=>{if(e.target===pop){let r=pop.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)pop.close()}};
const filters=all('[data-filter]');
filters.forEach(b=>b.onclick=()=>{
 filters.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
 cards.forEach(c=>c.hidden=b.dataset.filter!=='0'&&c.dataset.type!==b.dataset.filter);
 $('#total').textContent=String(cards.filter(c=>!c.hidden).length).padStart(2,'0')
});
