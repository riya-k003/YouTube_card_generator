const addbtn = document.querySelector("button");
const videoContainer = document.getElementById("videoContainer")



addbtn.addEventListener("click", function(){
 const title = document.getElementById("title").value;
const channel = document.getElementById("channel").value;
const views = document.getElementById("views").value;
const months = document.getElementById("months").value;
const duration = document.getElementById("duration").value;
 

const addview = ({views}) =>{
    if(views >= 1000 && views<1000000){
        return `${views/1000}K`;
    }
    else if(views >= 1000000 && views < 1000000000){
        return `${views/1000000}M`;
    }
    else if(views >= 1000000000){
        return `${views/1000000000}B`;
    }
    
}
const card = document.createElement("div");
card.classList.add("card")
card.innerHTML = `
<div class="v-container">
<div class="thumbnail">
<img src="161316727.jpeg" alt="video thumbnail">
<div class="duration">${duration}</div>
</div>
<div class="video-info">
<div class="channel-logo"></div>
<div class="video-details">
<h3>${title}</h3>
<p>${channel} </p>
<p>${addview({views})} views  ${months} months ago</p>
</div>
</div>
</div>
`
videoContainer.appendChild(card);

document.getElementById("title").value ="";
document.getElementById("channel").value="";
document.getElementById("views").value="";
document.getElementById("months").value="";
document.getElementById("duration").value="";

})