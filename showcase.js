(()=>{
 const movie=document.querySelector('.movie'), video=movie.querySelector('video'), play=movie.querySelector('button')
 const list=document.querySelectorAll('.reels a')
 const narrow=matchMedia('(max-width:760px)')
 play.hidden=false
 video.controls=false
 function start(){
   if(!video.getAttribute('src'))video.src=list[0].href
   play.hidden=true
   video.controls=true
   video.play().catch(()=>{if(video.paused)play.hidden=false})
 }
 play.onclick=start
 list.forEach(link=>link.onclick=e=>{
   if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
   e.preventDefault()
   if(!link.hasAttribute('aria-current')){
     list.forEach(a=>a.removeAttribute('aria-current'))
     link.setAttribute('aria-current','true')
     video.pause()
     const title=link.lastChild.textContent
     movie.nextElementSibling.textContent=link.dataset.summary
     video.setAttribute('aria-label',title)
     play.setAttribute('aria-label','Play '+title)
     video.poster=link.href.replace('.mp4','.webp')
     video.src=link.href
   }
   if(narrow.matches)movie.scrollIntoView({block:'center'})
   start()
 })
 video.onended=()=>{video.controls=false;play.hidden=false}
 new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)video.pause()}).observe(video)
 const demo=document.querySelector('.frame-demo'),photo=demo.querySelector('img')
 const rules=['Your starting frame','Complete a city','Fully color a city','Earn 1 platinum city','Earn 5 platinum cities','Earn 10 platinum cities','Earn 20 platinum cities']
 const tones=['#969fa2','#17c285','#268fff','#a661f7','#ffb815','#c2d4eb','#3de0ff']
 let city='Kyoto',tier=4
 function preview(){
   demo.querySelectorAll('.cities button').forEach(b=>b.setAttribute('aria-pressed',String(tier>0&&city===b.textContent)))
   photo.src='assets/films/'+(tier===0?'Default':city)+'.webp'
   photo.alt=tier===0?'Explorer cottage':city
   demo.dataset.tier=tier
   demo.style.setProperty('--tone',tones[tier])
   demo.querySelector('strong').textContent=demo.querySelectorAll('.tiers button')[tier].title
   demo.querySelector('output span').textContent=rules[tier]
 }
 for(const group of demo.querySelectorAll('[role=group]')){
   const buttons=group.querySelectorAll('button')
   buttons.forEach((b,i)=>{
     if(b.title)b.style.setProperty('--swatch',tones[i])
     b.onclick=()=>{
       buttons.forEach(a=>a.setAttribute('aria-pressed',String(a===b)))
       if(b.title)tier=i
       else {city=b.textContent;if(!tier){demo.querySelectorAll('.tiers button')[1].click();return}}
       preview()
     }
   })
 }
 preview()
 demo.hidden=false
})()
