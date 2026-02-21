const hour=document.querySelector(".hour");
const minute=document.querySelector(".minute");
const second=document.querySelector(".second");

function setData(){
    const now=new Date();

    const getSecond=now.getSeconds();
    const getMinute=now.getMinutes();
    const getHour=now.getHours();


    const seconddegree=(getSecond/60)*360;
    const minutdegree=(getMinute/60)*360;
    const hourdegree=(getHour/12)*360;

    second.style.transform=`rotate(${seconddegree}deg)`;
    minute.style.transform=`rotate(${minutdegree}deg)`;
    hour.style.transform=`rotate(${hourdegree}deg)`; 
}

setInterval(setData,1000);