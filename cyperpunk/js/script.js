var swiper = new Swiper(".mySwiper", {
	loop:true
});
document.addEventListener('DOMContentLoaded',()=>{
	let scrollItem = document.querySelectorAll('.scroll-item')
	let line = document.querySelector('.progress-line__item')
	
	const scrollAnimate = () =>{
		let windowCenter = (window.innerHeight / 2) + window.scrollY;
		scrollItem.forEach(el =>{
			let scrollOffset = el.offsetTop + (el.offsetHeight / 2);
			if(windowCenter >= scrollOffset){
				el.classList.add('animation-class');
			}
			else{
				el.classList.remove('animation-class');

			}
		})
	}
	
	const headerFixed = () =>{
		let top = document.querySelector('.top')
		let header = document.querySelector('.header')
		let scrollTop = window.scrollY;
		let topCenter = top.offsetHeight/2;
	
		
		if(scrollTop>=topCenter){ 
			header.classList.add('fixed')
			top.style.marginTop = `${header.offsetHeight}px`
		}
	
		else{ 
			header.classList.remove('fixed');
		}
	}
	const progressAnimate = ()=>{
		let scrollTop =  window.scrollY;
		let windowHeight =  window.innerHeight; // высота окна 
		let siteHeight = document.documentElement.scrollHeight; // высота всего сайта
		
		let percent = Math.floor(scrollTop / (siteHeight - windowHeight) * 100); // проценты прокрутки сайта
		line.style.width = `${percent}%`
		
		
	}
	window.addEventListener('scroll', ()=>{
		headerFixed();
		scrollAnimate();
		progressAnimate();
	})
})