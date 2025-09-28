function randomNumber(){
  let number = Math.floor(Math.random()*100)+1;
  return number;
}

let number = randomNumber();

function matchNumber(guess){
  if(guess === number){
    return "Great You Win";
  }else if(guess > number){
    return "Too High";
  }else if(guess < number){
    return "Too Low";
  }
}
 
function userInput(){
  let input = document.getElementById('guessInput');
  let guess =Number(input.value);
  input.value = "";
  let result = matchNumber(guess);
  let message = document.getElementById('message');
  message.innerHTML = result;
  setTimeout(()=>{
    message.innerHTML ="";
  },2000)

  if( result === "Great You Win"){
    setTimeout(()=> {
      window.location.reload();
    },5000)
  }
  attemptCount();
  attemptGet();
}

function keyReading(event){
  if(event.key === "Enter"){
    userInput();
  }
  return;
}

function cancelButton(){
  window.location.reload();
}

let attemptRemain = 10;

function attemptCount(){
 if(attemptRemain > 0){
  attemptRemain--;
  let attemptLeft = document.getElementById('attemptLeft');
  attemptLeft.innerHTML = `${attemptRemain}`;
  setTimeout(()=>{
    attemptLeft.innerHTML= ""
  },2000)
 }

 if(attemptRemain === 0){
  alert( `0 attempt left, You lost game. Game Over`)
 }

 if(attemptRemain === 0){
  window.location.reload();
 }
}

let attempt = 0;

function attemptGet(){
    attempt++;
    let attemptUse = document.getElementById('attempts');
    attemptUse.innerHTML = `${attempt}`;
}
