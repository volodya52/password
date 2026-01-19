let btn=document.querySelector('btn');
let genpass=document.querySelector('gen-pass');
let rage=document.querySelector('range');
let genUpper=document.querySelector('up');
let genLess=document.querySelector('less');
btn.addEventListener('click',()=>{
    let chars='';
    let password='';
    if(genUpper.checked){
        chars+='QWERTYUIOPASDFGHJKLZXCVBNM';
    }
    if(chars==''){
        genpass.textContent='Не выбрано условие';
    }else{
        for(let i=0; i<rage.value;i++){
            password+=chars.charAt(Math.floor(Math.random()*chars.length))
        }
        genpass.textContent=password;
    }
    
    
})