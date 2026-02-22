const printWord=(wordArr)=>{
    document.getElementById("wordplace").classList.remove("hidden")
    document.getElementById("wordnplace").classList.add("hidden")
      const wordPlace=document.getElementById("wordplace")
      wordPlace.innerHTML=``
        console.log(wordArr)
        if(wordArr.length==0){
          document.getElementById("wordnfound").classList.remove('hidden')
          document.getElementById("wordnplace").classList.add("hidden")
          document.getElementById("wordplace").classList.add("hidden")
          document.getElementById('sppner').classList.add("hidden")
        }else{
          document.getElementById("wordnfound").classList.add('hidden')
        wordArr.forEach(word=>{
          wordPlace.innerHTML+=`<div id="words" class="text-center bg-white p-10 rounded-lg">
          <p class="font-bold text-3xl py-1">${word.word}</p>
          <p class="py-1">Meaning /Pronounciation</p>
          <p class="font-semibold text-3xl py-1">${word.meaning?word.meaning:"not found"}/${word.pronunciation?word.pronunciation:"not found"}</p>
          <div class="flex justify-between pt-10">
            <div onclick="info(${word.id})" class="p-4 rounded bg-blue-300">
          <i class="fa-solid fa-circle-info"></i>
          </div>
          <div onclick="pronounceWord('${word.word}')" class="p-4 rounded bg-blue-300">
          <img class="h-4" src="./assets/pngegg.png" alt="">
          </div>`
          document.getElementById('sppner').classList.add("hidden")
        })}
    }
function pronounceWord(word) {
  console.log(word)
   const utterance = new SpeechSynthesisUtterance(word);
   utterance.lang = "en-EN"; // English
   window.speechSynthesis.speak(utterance);
}

const activeBtn = (btn)=>{
  const lebtns = document.querySelectorAll(".lebtn")
  lebtns.forEach(e=>e.classList.remove("active"))
  btn.classList.add("active")
}
const info=async(id)=>{
 const url = `https://openapi.programming-hero.com/api/word/${id}`
 const res = await fetch(url);
 const detail = await res.json();
 displayWordDetail(detail.data); 
}
const displayWordDetail =(wainf)=>{
   console.log(wainf);
   document.getElementById("my_modal_5").showModal()
   document.getElementById("detailinfo").innerHTML=`<h1 class="text-4xl font-bold">${wainf.word}(<i class="fa-solid fa-microphone-lines"></i>:${wainf.pronunciation})</h1>
        <h3 class="text-2xl font-bold py-3">Meaning</h3>
        <p class="text-lg">${wainf.meaning}</p>
    
        <h3 class="text-2xl font-bold py-3">Example</h3>
        <p class="text-lg">${wainf.sentence}</p>
        <h3 class="text-2xl font-bold py-3">সমার্থক শব্দ গুলো</h3>
        <div id="synomymes" class="flex gap-5 flex-wrap">
        </div>`
        const syncontiner=document.getElementById("synomymes")
        console.log(syncontiner)
        let synword=''
       const synonyms = wainf.synonyms
      synonyms.forEach(syn=>{
        if(syn){synword+=`<div>
           <button class="btn btn-soft btn-primary">${syn}</button>
         </div>`}else{synword+=`<div>
           <button class="btn btn-soft btn-primary">not found</button>
         </div>`}       
        })
        console.log(synword)
      syncontiner.innerHTML=synword
}
  

fetch('https://openapi.programming-hero.com/api/levels/all')
.then(res=>res.json())
.then(level=>displayLevel(level.data))
const displayLevel =(objs)=>{
  const lesiondiv = document.getElementById("lsnd");
  lesiondiv.innerHTML=""
  let addelement =""
  objs.forEach(obj=>{
    // console.log(obj.level_no)
    addelement+=`<button onclick="words(this,${obj.level_no})"class="btn btn-outline btn-primary mx-4 p-5 lebtn"><img src="./assets/fa-book-open.png" alt=""> lesson-${obj.level_no}</button>`
  })
  lesiondiv.innerHTML+=addelement
}
const words=async(btn,texts)=>{
  const wordPlace=document.getElementById("wordplace")
           wordPlace.innerHTML=""
  await document.getElementById("wordnfound").classList.add('hidden')
  await document.getElementById('sppner').classList.remove("hidden")
  await document.getElementById("wordnplace").classList.add("hidden")
  await document.getElementById("wordplace").classList.remove("hidden")
  activeBtn(btn)
    let url=await fetch(`https://openapi.programming-hero.com/api/level/${texts}`)
    const rese=await url.json()
    const text=rese.data
    printWord(text)
}
const search=()=>{
fetch("https://openapi.programming-hero.com/api/words/all")
  .then(x => x.json())
  .then(y => displayWord(y.data))

const displayWord = (p) => {
  const dv = document.getElementById("textv.").value
                .toLowerCase()
                .trim()

  const result = p.filter(obj =>
    obj.word.toLowerCase().trim().includes(dv)
  )
  
    printWord(result)
 }
}