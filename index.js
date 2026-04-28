const ContinueBtn = document.getElementById("ContinueBtn");
  const game2Container = document.getElementById("game2Container");
  let imgStore = [];
  let totalDice =[];

addEventListener("DOMContentLoaded",()=>{
    game2Container.innerHTML = (`
        <div><h1>Roll your dice</h1>
            <input type="number" min="1" id="diceInput">
    <br>
    <button id="rollBtn">ROLL</button>
    <div id="imgDisplay"></div>
    <div id="scoreDiceDisplay"></div>   </div>
        `);
        const rollBtn = document.getElementById("rollBtn");
        rollBtn.addEventListener('click',()=>{
            const imgDisplay = document.getElementById("imgDisplay");
            const scoreDiceDisplay = document.getElementById("scoreDiceDisplay");
            const diceInput = document.getElementById("diceInput");
            const NofDice = diceInput.value;
            dicePlay(NofDice);
            diceInput.value =("");
        }); });

function dicePlay(dice){ 
    if(dice < 1){
        scoreDiceDisplay.innerHTML ="";
        imgDisplay.innerHTML ="";
    }else{
            for(let i=0;i<dice;i++){
        const randomDice = Math.floor(Math.random() * (6));
        imgStore.push(`<img src="img/img${randomDice}.png" alt="dice${randomDice +1}"> <strong>DICE${randomDice +1}</strong>  `)
        totalDice.push(randomDice+1);    }    
    imgDisplay.innerHTML = imgStore.join('') ;
    const TotalDice = totalDice.reduce((a,b)=>{
        return a+b;
    });
    scoreDiceDisplay.innerHTML = (`<h2>Total | ${TotalDice}</h2>`);
    imgStore.splice(0,imgStore.length)
    totalDice.splice(0,totalDice.length)
    }

}



