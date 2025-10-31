
const randomNumber = () => {
  let randomNumber1 = Math.floor(Math.random() * 6) + 1;
  let randomNumber2 = Math.floor(Math.random() * 6) + 1;

  updateImage(randomNumber1, randomNumber2);
};

const updateImage = (randomNumber1, randomNumber2) => {
  let img1 = document.querySelector(".img1");
  let img2 = document.querySelector(".img2");

  img1.setAttribute("src", `images/dice${randomNumber1}.png`);
  img2.setAttribute("src", `images/dice${randomNumber2}.png`);
  result(randomNumber1, randomNumber2);
};
window.addEventListener("load", randomNumber);

const result=(randomNumber1,randomNumber2)=>{
    if(randomNumber1>randomNumber2){
        document.querySelector("h1").innerText="🚩 Player 1 Wins!";
    }else if(randomNumber1<randomNumber2){
        document.querySelector("h1").innerText="Player 2 Wins! 🚩";
    }else{
        document.querySelector("h1").innerText="Draw!";
    }
}