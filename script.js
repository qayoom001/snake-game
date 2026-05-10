const canvas = document.getElementById("gameCanvas");

const ctx = canvas.getContext("2d");

const box = 20;

let snake = [
  { x: 200, y: 200 }
];

let direction = "RIGHT";

let food = randomFood();

let score = 0;

let highScore =
localStorage.getItem("highScore") || 0;

document.getElementById("highScore").innerText =
highScore;

// Arrow controls
document.addEventListener(
  "keydown",
  changeDirection
);

// ENTER retry system
document.addEventListener(
  "keydown",
  function(event){

    if(event.key === "Enter"){

      let gameOverBox =
      document.getElementById(
        "gameOverBox"
      );

      // Retry only when game over screen visible
      if(
        !gameOverBox.classList.contains(
          "hidden"
        )
      ){

        retryGame();
      }
    }
  }
);

function randomFood(){

  return{

    x:
    Math.floor(Math.random()*20)
    * box,

    y:
    Math.floor(Math.random()*20)
    * box
  };
}

function changeDirection(event){

  if(
    event.key === "ArrowUp" &&
    direction !== "DOWN"
  ){

    direction = "UP";
  }

  else if(
    event.key === "ArrowDown" &&
    direction !== "UP"
  ){

    direction = "DOWN";
  }

  else if(
    event.key === "ArrowLeft" &&
    direction !== "RIGHT"
  ){

    direction = "LEFT";
  }

  else if(
    event.key === "ArrowRight" &&
    direction !== "LEFT"
  ){

    direction = "RIGHT";
  }
}

function drawGame(){

  // Clear screen
  ctx.clearRect(
    0,
    0,
    canvas.width,
    canvas.height
  );

  // Background
  ctx.fillStyle = "#0a0000";

  ctx.fillRect(
    0,
    0,
    canvas.width,
    canvas.height
  );

  // FOOD
  ctx.shadowColor = "red";

  ctx.shadowBlur = 30;

  let bloodGradient =
  ctx.createRadialGradient(
    food.x + 10,
    food.y + 10,
    2,
    food.x + 10,
    food.y + 10,
    10
  );

  bloodGradient.addColorStop(
    0,
    "#ff6666"
  );

  bloodGradient.addColorStop(
    1,
    "#660000"
  );

  ctx.fillStyle = bloodGradient;

  ctx.beginPath();

  ctx.arc(
    food.x + 10,
    food.y + 10,
    10,
    0,
    Math.PI * 2
  );

  ctx.fill();

  ctx.shadowBlur = 0;

  // SNAKE
  for(let i=0;i<snake.length;i++){

    ctx.shadowColor = "red";

    ctx.shadowBlur = 20;

    let gradient =
    ctx.createLinearGradient(
      snake[i].x,
      snake[i].y,
      snake[i].x + box,
      snake[i].y + box
    );

    gradient.addColorStop(
      0,
      "#ff0000"
    );

    gradient.addColorStop(
      1,
      "#550000"
    );

    ctx.fillStyle = gradient;

    ctx.beginPath();

    ctx.roundRect(
      snake[i].x,
      snake[i].y,
      box,
      box,
      5
    );

    ctx.fill();

    // Eyes
    if(i === 0){

      ctx.fillStyle = "white";

      ctx.beginPath();

      ctx.arc(
        snake[i].x + 5,
        snake[i].y + 6,
        2,
        0,
        Math.PI * 2
      );

      ctx.arc(
        snake[i].x + 15,
        snake[i].y + 6,
        2,
        0,
        Math.PI * 2
      );

      ctx.fill();

      ctx.fillStyle = "black";

      ctx.beginPath();

      ctx.arc(
        snake[i].x + 5,
        snake[i].y + 6,
        1,
        0,
        Math.PI * 2
      );

      ctx.arc(
        snake[i].x + 15,
        snake[i].y + 6,
        1,
        0,
        Math.PI * 2
      );

      ctx.fill();
    }

    ctx.shadowBlur = 0;
  }

  let snakeX = snake[0].x;

  let snakeY = snake[0].y;

  // Movement
  if(direction === "UP")
    snakeY -= box;

  if(direction === "DOWN")
    snakeY += box;

  if(direction === "LEFT")
    snakeX -= box;

  if(direction === "RIGHT")
    snakeX += box;

  // Eat food
  if(
    snakeX === food.x &&
    snakeY === food.y
  ){

    score++;

    document.getElementById(
      "score"
    ).innerText = score;

    // High score
    if(score > highScore){

      highScore = score;

      localStorage.setItem(
        "highScore",
        highScore
      );

      document.getElementById(
        "highScore"
      ).innerText = highScore;
    }

    food = randomFood();

  }else{

    snake.pop();
  }

  let newHead = {

    x: snakeX,

    y: snakeY
  };

  // COLLISION
  if(

    snakeX < 0 ||

    snakeY < 0 ||

    snakeX >= canvas.width ||

    snakeY >= canvas.height ||

    selfCollision(newHead)

  ){

    gameOver();

    return;
  }

  snake.unshift(newHead);
}

function selfCollision(head){

  for(let i=0;i<snake.length;i++){

    if(

      head.x === snake[i].x &&

      head.y === snake[i].y

    ){

      return true;
    }
  }

  return false;
}

function gameOver(){

  clearInterval(game);

  document.getElementById(
    "gameOverBox"
  ).classList.remove("hidden");
}

function retryGame(){

  snake = [
    { x: 200, y: 200 }
  ];

  direction = "RIGHT";

  food = randomFood();

  score = 0;

  document.getElementById(
    "score"
  ).innerText = 0;

  document.getElementById(
    "gameOverBox"
  ).classList.add("hidden");

  game = setInterval(
    drawGame,
    100
  );
}

// Start game
let game =
setInterval(drawGame,100);