document.addEventListener('DOMContentLoaded',()=>{
    let playWin = document.querySelector('.play_win')
    let playImge  = document.querySelector('.play_win_images')
    function Anim(){
        let windowCenter = (window.innerHeight / 2) + window.scrollY;
        let centerSection = playWin.offsetTop  + (playWin.offsetHeight / 2)
        if(windowCenter >= centerSection){
            playImge.classList.add('win-animation')
        }
        else{
            playImge.classList.remove('win-animation')
        }
        
        
    }
	window.addEventListener('scroll', ()=>{
        Anim()
    })
})