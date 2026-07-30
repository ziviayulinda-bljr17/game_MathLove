let skor=0;

let waktu=30;

let soalKe=0;

let totalSoal=10;

let jawabanBenar;

let timer;

let selesai=false;



const soal=
document.getElementById("soal");


const pilihan=
document.getElementById("pilihan");


const score=
document.getElementById("score");


const timerText=
document.getElementById("timer");



const notifikasi=
document.getElementById("notifikasi");


const emojiHasil=
document.getElementById("emojiHasil");


const pesanHasil=
document.getElementById("pesanHasil");


const tambahanSkor=
document.getElementById("tambahanSkor");




function mulaiGame(){


skor=0;

waktu=30;

soalKe=0;

selesai=false;


score.innerHTML=0;

timerText.innerHTML=30;


buatSoal();


clearInterval(timer);


timer=setInterval(()=>{


waktu--;


timerText.innerHTML=waktu;



if(waktu<=0){

akhirGame();

}


},1000);



}






function buatSoal(){


if(selesai)return;


soalKe++;


let a=
Math.floor(Math.random()*20)+1;


let b=
Math.floor(Math.random()*20)+1;


let operasi=
Math.floor(Math.random()*3);



if(operasi==0){


jawabanBenar=a+b;


soal.innerHTML=
`${a} + ${b} = ?`;


}


else if(operasi==1){


jawabanBenar=a-b;


soal.innerHTML=
`${a} - ${b} = ?`;


}


else{


jawabanBenar=a*b;


soal.innerHTML=
`${a} × ${b} = ?`;


}



buatPilihan();


}






function buatPilihan(){


pilihan.innerHTML="";


let jawaban=[jawabanBenar];


while(jawaban.length<4){


let angka=
jawabanBenar+
Math.floor(Math.random()*30)-15;


if(!jawaban.includes(angka)){

jawaban.push(angka);

}


}



jawaban.sort(
()=>Math.random()-0.5
);



jawaban.forEach(nilai=>{


let tombol=
document.createElement("button");


tombol.innerHTML=nilai;


tombol.onclick=()=>cekJawaban(nilai);


pilihan.appendChild(tombol);



});



}







function cekJawaban(nilai){


if(selesai)return;



if(nilai===jawabanBenar){


skor+=100;

tampilNotif(true);


}

else{


skor-=50;


tampilNotif(false);


}



score.innerHTML=skor;



if(soalKe>=totalSoal){


akhirGame();


}

else{


setTimeout(()=>{

buatSoal();

},500);


}



}






function tampilNotif(benar){


notifikasi.classList.add("tampil");


if(benar){


notifikasi.className=
"tampil menang";


emojiHasil.innerHTML="🥳🎉";


pesanHasil.innerHTML=
"Benar! Hebat 💗";


tambahanSkor.innerHTML=
"+100 ⭐";


}

else{


notifikasi.className=
"tampil sedih";


emojiHasil.innerHTML="🥺💔";


pesanHasil.innerHTML=
"Salah 😢";


tambahanSkor.innerHTML=
"-50 💧";


}



setTimeout(()=>{


notifikasi.classList.remove("tampil");


},1000);


}







function akhirGame(){


clearInterval(timer);


selesai=true;


notifikasi.classList.add("tampil");



if(skor>500){


notifikasi.className=
"tampil menang";


emojiHasil.innerHTML=
"🏆🥳";


pesanHasil.innerHTML=
"KAMU MENANG!";


}

else{


notifikasi.className=
"tampil sedih";


emojiHasil.innerHTML=
"🥺💔";


pesanHasil.innerHTML=
"KAMU KALAH";


}


tambahanSkor.innerHTML=
"Skor Akhir: "+skor;



}




function ulangGame(){


mulaiGame();


}



mulaiGame();