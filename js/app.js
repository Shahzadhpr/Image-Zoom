
let imgContainer = document.querySelector('.container')
let image = document.querySelector('img')

imgContainer.addEventListener('mousemove', e => {
    
    // console.log("clientX :", e.clientX, "offsetLeft :", e.target.offsetLeft, "clientY :", e.clientY, "offsetTop :", e.target.offsetTop);    

    let xPosition = e.clientX - e.target.offsetLeft
    let yPosition = e.clientY - e.target.offsetTop
    
    image.style.transformOrigin = `${xPosition}px ${yPosition}px`
    image.style.transform = `scale(2.5)`

})

imgContainer.addEventListener('mouseleave', e => {
        
    image.style.transformOrigin = `center center`
    image.style.transform = `scale(1)`

})