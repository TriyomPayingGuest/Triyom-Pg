"use strict";
const menu=document.querySelector(".menu"),nav=document.querySelector("#nav");
function closeNav(){nav.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.setAttribute("aria-label","Open navigation")}
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?"Close navigation":"Open navigation")});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeNav));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeNav()});
const dialog=document.querySelector("#lightbox"),full=document.querySelector("#full-photo"),caption=document.querySelector("#photo-caption");
document.querySelectorAll("[data-photo]").forEach(b=>b.addEventListener("click",()=>{full.src=b.dataset.photo;full.alt=b.querySelector("img").alt;caption.textContent=full.alt;dialog.showModal()}));
document.querySelector("#close-photo").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
document.querySelector("#inquiry").addEventListener("submit",e=>{e.preventDefault();let branch=document.querySelector("#branch-choice").value;if(!branch)return;let message="Hi, I am interested in Triyom PG — "+branch+". Can I check current availability and book a visit?";window.location.href="https://wa.me/919427107124?text="+encodeURIComponent(message)});
document.querySelector("#year").textContent=new Date().getFullYear();
