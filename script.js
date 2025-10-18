 let botao =document.querySelector(".btn")
        botao.addEventListener("click", function(){
            
            let r = Math.floor(Math.random()*256)
            let g = Math.floor(Math.random()*256)
            let b = Math.floor(Math.random()*256)

            let cor = `rgb(${r}, ${g}, ${b})`;

            document.body.style.backgroundColor = cor
        });

        