const radio=document.querySelector('#settings')
const volume=document.querySelector('#volume')
function tune(){
 radio.style.setProperty('--needle',5+volume.valueAsNumber*.9+'%')
}
volume.addEventListener('input',tune)
radio.addEventListener('toggle',tune)
document.querySelector('#defaults').addEventListener('click',()=>queueMicrotask(tune))
tune()
