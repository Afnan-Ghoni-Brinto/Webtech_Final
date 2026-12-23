const clubSearch=document.getElementById("clubSearch");
const clubCategory=document.getElementById("clubCategory");
const clubCards=document.querySelectorAll(".club-card");
const clubsEmpty=document.getElementById("clubsEmpty");

function filterClubs(){
  const term=clubSearch.value.trim().toLowerCase();
  const category=clubCategory.value;
  let visible=0;
  clubCards.forEach(card=>{
    const textMatch=card.dataset.name.includes(term)||card.textContent.toLowerCase().includes(term);
    const categoryMatch=category==="all"||card.dataset.category===category;
    card.hidden=!(textMatch&&categoryMatch);
    if(!card.hidden) visible++;
  });
  clubsEmpty.hidden=visible!==0||clubCards.length===0;
}
clubSearch.addEventListener("input",filterClubs);
clubCategory.addEventListener("change",filterClubs);
