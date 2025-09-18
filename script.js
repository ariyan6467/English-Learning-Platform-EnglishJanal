


let levelcontainer = document.querySelector("#level-container")
console.log(levelcontainer);
levelcontainer.innerHTML = " ";


fetch("https://openapi.programming-hero.com/api/levels/all")
.then((res) => res.json())
.then((json) => appearLevels(json.data));


function appearLevels(levels){
    console.log(levels)

    levels.forEach(level => {
        console.log(level)

        let btn = document.createElement("button");
        btn.innerHTML = `
        <button id = "level-${level.level_no}"  
        onclick =" loadLevelWord(${level.level_no})" 
        class="btn btn-outline btn-primary level-btn"><i class="fa-solid fa-book-open"></i>Level-${level.level_no}</button>

        `
        levelcontainer.appendChild(btn);
        

        
    });

}

// FETCH API ACCARDING TO LEVELS
function loadLevelWord(id){
    
    console.log(id)
    const url = `https://openapi.programming-hero.com/api/level/${id}`;//API's are diffrent between levels so last number is dynamically change
    console.log(url)
    fetch(url)
    .then((res)=>res.json())
    .then((data)=> {
        appearCards(data.data)
        
      
      let idwalaClickedBtn = document.querySelector(`#level-${id}`) ;
      removeActiveBtn();//remove all active property from all btns before clicking next btn.(57) 
      console.log(idwalaClickedBtn);
      idwalaClickedBtn.classList.add("activeBtn"); 

    });

 }


 function removeActiveBtn(){

    let levelBtns = document.querySelectorAll(".level-btn");
      console.log(levelBtns);

      levelBtns.forEach(btn => {
        btn.classList.remove("activeBtn")
      })

 }
   
    
function appearCards (words)  {
    console.log(words);
    let cardContainer = document.querySelector("#cardContainer");
     cardContainer.innerHTML = " ";

     if(words.length === 0){
         cardContainer.innerHTML = `
         <div class="col-span-full text-center p-15 space-y-5">
            <img class="mx-auto" src="./assets/alert-error.png" alt="" srcset="">
            <p class="font-semibold text-xl opacity-50 font-mono">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
            
            <h2 class="font-extrabold text-5xl font-mono">নেক্সট Lesson এ যান</h2>
        </div>

         `;
          return;
       } 

    
    words.forEach(word => {
        
      // let result = condition ? valueIfTrue : valueIfFalse;

    let cards = document.createElement("div");
    cards.innerHTML = `
         <div id="cards" class="bg-white p-10  m-3 rounded-xl text-center leading-9 ">
            <h2 class=" font-extrabold text-2xl">${word.word}</h2>
            <span>Meaning/Pronounciation</span>
            <span class=" font-extrabold text-xl ">${word.meaning === null ? "Not found":word.meaning }/${word.pronunciation === null ? "Not found":word.pronunciation}</span>
            <div class="flex justify-between my-5  ">
                 <button onclick="loadWordDetails(${word.id})" class="bg-[#CFCFCF] px-2 rounded-xl"><i class="fa-solid fa-circle-info"></i> </button>
                 <button class="bg-[#CFCFCF] px-2 rounded-xl"><i class="fa-solid fa-volume-high"></i></button>
             </div>

         </div>

         `
        
          
        cardContainer.appendChild(cards);
    
           })
}

 function loadWordDetails(detail){
    url = `https://openapi.programming-hero.com/api/word/${detail}`;
    fetch(url)
    .then((res) => res.json())
    .then(detail => {
       appearModal(detail.data)

    } )
}

function appearModal(wordDetail){
    console.log(wordDetail);

    let modal = document.querySelector("#my_modal_5");
    console.log(modal);
    
     //demo
//      {
//   "status": true,
//   "message": "successfully fetched a word details",
//   "data": {
//     "word": "Zephyr",
//     "meaning": "মৃদু বাতাস / হালকা হাওয়া",
//     "pronunciation": "জেফার",
//     "level": 5,
//     "sentence": "A gentle zephyr made the leaves rustle.",
//     "points": 5,
//     "partsOfSpeech": "noun",
//     "synonyms": [
//       "breeze",
//       "wind",
//       "gust"
//     ],
//     "id": 50
//   }
// }

    modal.innerHTML =`<div class="modal-box">

    


      <div class="text-left text-xl p-5 leading-10 m-5 bg-gray-300 rounded-xl flex flex-col items-start">
    <h3 class="font-bold text-xl"> ${wordDetail.word} (<i class="fa-solid fa-microphone-lines"></i>:
        <span>${wordDetail.pronunciation}</span>)</h3>
    
    <div class=" font-semibold my-2">
       <p>Meaning</p>
       <span>${wordDetail.meaning}</span>
    </div>

    <div class=" font-semibold my-2 leading-7">
        <p>Example</p>
        <span class="text-sm opacity-65"> ${wordDetail.sentence}</span>
    </div>

    <div class=" font-semibold my-2 leading-7">
        <p>সমার্থক শব্দ গুলো </p>
        <div class="text-sm space-x-3.5 my-2.5">
          <span class="bg-gray-400 p-0.5  rounded-b-sm">${wordDetail.synonyms[0]} </span>
          <span class="bg-gray-400 p-0.5  rounded-b-sm">${wordDetail.synonyms[1]} </span>
          <span class="bg-gray-400 p-0.5  rounded-b-sm">${wordDetail.synonyms[2]}</span>
        </div>
        
    </div>

    <div class="modal-action">
      <form method="dialog">
        
        <button class="btn btn-wide btn-primary">Complete learning</button>
      </form>
    </div>
    
</div>
    
  </div>`
    modal.showModal();
    


}


