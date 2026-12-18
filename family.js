const family=document.querySelector('#family'), card=family.querySelector('.card')
const original=new Image()
original.onload=()=>{
 const w=original.width,h=original.height
 const base=document.createElement('canvas')
 base.width=w;base.height=h
 const bg=base.getContext('2d')
 bg.drawImage(original,0,0)
 card.prepend(base)
 const branches=[[20,43,77,83,117],[399,117,81,99,136],[20,211,56,80,265],[424,302,56,108,348],[20,425,67,150,533],[399,584,81,95,668],[20,708,65,116,797],[438,735,42,82,751]]
 const lines=[[209,143,80,97],[130,241,243,27],[105,298,291,27],[85,339,330,20],[150,359,196,20],[158,405,185,47],[90,457,322,22],[129,481,243,21],[145,504,211,21],[215,544,72,40],[176,612,151,44],[91,663,320,22],[119,688,263,21],[121,711,259,22],[81,770,342,70]]
 function piece([x,y,width,height,anchor],i){
  const left=Math.round(x*w/500),top=Math.round(y*h/997)
  const c=document.createElement('canvas')
  c.width=Math.round(width*w/500);c.height=Math.round(height*h/997)
  const ctx=c.getContext('2d')
  ctx.drawImage(original,-left,-top)
  const pixels=ctx.getImageData(0,0,c.width,c.height)
  const d=pixels.data
  for(let p=0;p<d.length;p+=4)d[p+3]=255*(229-d[p+2])/28
  ctx.putImageData(pixels,0,0)
  const paper=bg.createPattern(patch,'repeat')
  bg.fillStyle=paper;bg.fillRect(left,top,c.width,c.height)
  c.style.cssText='left:'+left/w*100+'%;top:'+top/h*100+'%;width:'+c.width/w*100+'%'
  if(anchor){
   c.className='branch'
   c.style.transformOrigin=(x<100?'0% ':'100% ')+(anchor-y)/height*100+'%'
   c.style.animationDuration=(3.2+i%5*.45)/1.3225+'s'
   c.style.animationDelay=(-i*1.37)+'s'
  }else{
   c.className='line'
   c.style.animationDelay=(.65+i*.32)+'s'
  }
  card.append(c)
 }
 const patch=document.createElement('canvas')
 patch.width=150;patch.height=120
 patch.getContext('2d').drawImage(original,-175,-225)
 branches.forEach(piece);lines.forEach(piece)
}
original.src='family.png'
function route(){
 const third=location.hash==='#family',open=third||location.hash==='#invitation'
 const returning=!family.hidden
 family.hidden=!third
 if(open!==main.classList.contains('open')) show(open)
 inside.inert=!open||third
 if(third){family.scrollTop=0;family.focus({preventScroll:true})}
 else if(returning&&open)inside.querySelector('.details').focus({preventScroll:true})
}
inside.querySelector('.details').onclick=()=>{location.hash='family'}
function returnToInvite(){
 if(history.state?.direct)location.replace('#invitation')
 else history.back()
}
if(location.hash==='#family')history.replaceState({direct:true},'')
family.querySelector('button').onclick=returnToInvite
document.onkeydown=e=>{if(e.key==='Escape')family.hidden?show(false):returnToInvite()}
window.onhashchange=route
route()
