(()=>{
 const button=document.getElementById('music')
 const AudioEngine=window.AudioContext||window.webkitAudioContext
 let context,source,manualPause=false,backup
 function display(on){
  button.setAttribute('aria-pressed',String(on))
  button.setAttribute('aria-label',on?'Pause music':'Play music')
 }
 function fallback(){
  if(!backup){
   backup=new Audio('music.mp3')
   backup.loop=true
   backup.onplaying=()=>display(true)
   backup.onpause=()=>display(false)
   backup.ontimeupdate=()=>{if(backup.currentTime>=193.4)backup.currentTime=0}
  }
  if(!manualPause)backup.play().catch(()=>display(false))
 }
 function start(){
  if(manualPause)return
  if(backup||!AudioEngine)return fallback()
  if(!context){
   try{context=new AudioEngine()}catch{return fallback()}
   context.onstatechange=()=>{if(!backup)display(!!source&&context.state==='running')}
   fetch('music.mp3').then(r=>r.arrayBuffer()).then(bytes=>context.decodeAudioData(bytes)).then(buffer=>{
    // Blend the opening into the final audible seconds, then resume after the overlap.
    const end=Math.floor(193.42*buffer.sampleRate),blend=3*buffer.sampleRate
    for(let n=0;n<buffer.numberOfChannels;n++){
     const samples=buffer.getChannelData(n)
     for(let j=0;j<blend;j++){
      const t=j/blend*Math.PI/2
      samples[end-blend+j]=samples[end-blend+j]*Math.cos(t)+samples[j]*Math.sin(t)
     }
    }
    source=context.createBufferSource()
    source.buffer=buffer
    source.loop=true
    source.loopStart=3
    source.loopEnd=end/buffer.sampleRate
    source.connect(context.destination)
    source.start()
    display(context.state==='running')
   }).catch(fallback)
  }
  if(context.state!=='running')context.resume().catch(()=>{})
 }
 button.onclick=()=>{
  manualPause=button.getAttribute('aria-pressed')==='true'
  if(!manualPause)return start()
  if(backup)backup.pause()
  else context.suspend()
  display(false)
 }
 document.addEventListener('click',e=>{if(!button.contains(e.target))start()},true)
 start()
})()
