 let score;
  let scoreStrg = localStorage.getItem('score');
  score = scoreStrg ? JSON.parse(scoreStrg) : {
    won: 0,
    lost: 0,
    tie: 0
  };

  score.displayScore = function () {
    return `Score : won 🏆 ${this.won} lost 👎 ${this.lost} tie 🤝 ${this.tie}`;
  };

  function resetScore() {
    score = {
      won: 0,
      lost: 0,
      tie: 0,
      displayScore: function () {
        return `Score : won 🏆 ${this.won} lost 👎 ${this.lost} tie 🤝 ${this.tie}`;
      }
    };
    localStorage.setItem("score", JSON.stringify(score));
  }
    function computeChoice(){
      let randNum= Math.random()*3;
       if(randNum>0&&randNum<=1){
        return 'bat';
       }else if(randNum>1&&randNum<=2){
          return 'ball';
       }else{return 'stump';}}
    function getResult(userMove,computerMove){
      if(userMove==='bat'){
        if(computerMove==='ball'){
          score.won++;
          return'User has won';
        }else if(computerMove==='bat'){
          score.tie++;
          return'It is a tie';
        }else if(computerMove==='stump'){
          score.lost++;
         return'Computer has won';
        }   
      }else if(userMove==='ball'){
          if(computerMove==='ball'){
            score.tie++;
            return'It is a tie';
          }else if(computerMove==='bat'){
            score.lost++;
            return'Computer has won';
          }else if(computerMove==='stump'){
            score.won++;
           return'User has won';
          } 
      }else{
          if(computerMove==='ball'){
            score.lost++;
            return'Computer has won';
          }else if(computerMove==='bat'){
            score.won++;
            return'User has won';
          }else if(computerMove==='stump'){
            score.tie++;
            return'It is a tie';
          } 
      }
    }

    function showResult(userMove,computerMove,result){ 
          localStorage.setItem("score",JSON.stringify(score));
          document.querySelector('#a').innerText=userMove?`Your choice has ${userMove}`:'';
          document.querySelector('#b').innerText=computerMove?`Computer choice has ${computerMove}`:'';
          document.querySelector('#c').innerText=result?`Result - ${result}`:'';
          document.querySelector('#d').innerText=` ${score.displayScore()}`;
          
    }