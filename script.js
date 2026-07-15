const openBtn = document.getElementById("open");
const closeBtn = document.getElementById("close");

const overlay = document.getElementById("overlay");
const paper = document.querySelector(".paper");
const typing = document.getElementById("typing");


const message = `Madinaqizim ❤️

Birinchi navbatda ikalamizni tabriklayman.

Shuncha yo‘lni chiroyli bosib o'tganimizga,
shuncha vaqt birga bo'lganimizga
hammasi uchun rahmat.

Siz bilan hayotim boshqacha bo‘ldi,
yorug‘ va chiroyli ranglarga to‘ldi.

Hayotimdagi yetishmagan ranglarim,
yangi ma'noyim va maqsadim bo‘ldingiz.

Doim birga bo‘laylik iloyim ❤️

Doim baxtli bo‘lish nasib qilsin.

Yana bir bor Congratulations asal qijim 🥹❤️‍🔥

Meni borligingizga shukur.
Hammasi uchun rahmat sizga.

Mana shu 5-6 oyimiz
50-60 yil bo‘lib ketishini tilayman ❤️`;


let i = 0;


function typeWriter(){

    if(i < message.length){

        typing.innerHTML += message.charAt(i);

        i++;

        setTimeout(typeWriter,40);

    }

}



openBtn.onclick = function(){

    overlay.style.display = "flex";

    paper.classList.add("show");

    typing.innerHTML = "";

    i = 0;

    typeWriter();

};



closeBtn.onclick = function(){

    overlay.style.display = "none";

    paper.classList.remove("show");

    typing.innerHTML = "";

    i = 0;

};
