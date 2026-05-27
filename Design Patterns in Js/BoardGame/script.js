const board = document.querySelector(".game-board")
const start = document.querySelector(".btn-start")
const startModal = document.getElementById("startModal")
const gameOverModal = document.getElementById("gameOverModal")
const restart = document.querySelector(".btn-restart")
const finalScoreSpan = document.getElementById("finalScore")
const scoreSpan = document.getElementById("score")
const highScoreSpan = document.getElementById("high-score")

if (!board) {
    console.error("game-board not found");
}
const blocksize = 80;

const blocks = []
const col = Math.floor(board.clientWidth / blocksize)
const row = Math.floor(board.clientHeight / blocksize)
let gameInterval = null 
let dir = "Right"
let nextDir = "Right"
let score = 0
let highScore = localStorage.getItem("highScore") || 0
let food = {
                x : Math.floor(Math.random()*row),
                y : Math.floor(Math.random()*col)
}
const snake = [
    { x: 1, y: 5 },
]

function initializeGame() {
    snake.length = 0
    snake.push({ x: 1, y: 2 })
    dir = "Right"
    nextDir = "Right"
    score = 0
    scoreSpan.innerText = score
    let foodValid = false
    while(!foodValid) {
        food = {
            x : Math.floor(Math.random()*row),
            y : Math.floor(Math.random()*col)
        }
        foodValid = !snake.some(segment => segment.x === food.x && segment.y === food.y)
    }
    blocks[`${food.x}-${food.y}`].classList.add("food")
}





board.style.gridTemplateColumns = `repeat(${col}, 1fr)`
board.style.gridTemplateRows = `repeat(${row}, 1fr)`

for(let r = 0; r < row; r++){
    for(let c = 0; c < col; c++){
        const block = document.createElement("div")
        block.classList.add("block")
        board.appendChild(block)
        
        blocks[`${r}-${c}`] = block
    }
}

// Display high score on page load
if(highScoreSpan) {
    highScoreSpan.innerText = highScore
}

function render(){
// show snake 
    snake.forEach((segment, index) =>{
        if(index === 0) {
            // Snake head
            blocks[`${segment.x}-${segment.y}`].classList.add("snake-head")
        } else {
            // Snake body
            blocks[`${segment.x}-${segment.y}`].classList.add("fill")
        }
    })
    //show food
    blocks[`${food.x}-${food.y}`].classList.add("food")
}


function snakeMovement(){
    dir = nextDir
    let head = null

    // direction based movement
    if(dir === "Left"){
        head = {
            x: snake[0].x,
            y: snake[0].y - 1
        }
    }
    else if(dir === "Right"){
        head = {
            x: snake[0].x,
            y: snake[0].y + 1
        }
    }
    else if(dir === "Up"){
        head = {
            x: snake[0].x - 1,
            y: snake[0].y
        }
    }
    else if(dir === "Down"){
        head = {
            x: snake[0].x + 1,
            y: snake[0].y
        }
    }
    // to end game if it touches border
    if(
        head.x < 0 ||
        head.x >= row ||
        head.y < 0 ||
        head.y >= col
    ){
        clearInterval(gameInterval)
        endGame()
        return
    }
    // if snake touches itself then to out 
    for(let segment of snake) {
        if(segment.x === head.x && segment.y === head.y){
            clearInterval(gameInterval)
            endGame()
            return
        }
    }

    snake.forEach(segment =>{
          blocks[`${segment.x}-${segment.y}`].classList.remove("fill")
          blocks[`${segment.x}-${segment.y}`].classList.remove("snake-head")
          blocks[`${segment.x}-${segment.y}`].innerText = ""
    })

    // if snake eats the food 
    if(head.x == food.x && head.y == food.y){

        //grow snake
        snake.unshift(head)
        score++
        scoreSpan.innerText = score
        // clear previous snake posn
        blocks[`${food.x}-${food.y}`].classList.remove("food")

        // new food posn - ensure it doesn't spawn on snake
        let foodValid = false
        while(!foodValid) {
            food = {
                x : Math.floor(Math.random()*row),
                y : Math.floor(Math.random()*col)
            }
            foodValid = !snake.some(segment => segment.x === food.x && segment.y === food.y)
        }
            
        blocks[`${food.x}-${food.y}`].classList.add("food");   
    }else{
        //normal move
        snake.unshift(head)
        snake.pop()
    }
    render()
}

function endGame() {
    // Update high score
    if(score > highScore) {
        highScore = score
        localStorage.setItem("highScore", highScore)
        if(highScoreSpan) highScoreSpan.innerText = highScore
    }
    
    // Show game over modal
    finalScoreSpan.innerText = score
    gameOverModal.style.display = "flex"
}

function restartGame() {
    // Clear the board
    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill")
        blocks[`${segment.x}-${segment.y}`].classList.remove("snake-head")
    })
    blocks[`${food.x}-${food.y}`].classList.remove("food")
    
    // Initialize new game
    initializeGame()
    
    // Hide game over modal and show board
    gameOverModal.style.display = "none"
    
    // Clear any previous interval
    clearInterval(gameInterval)
    
    // Render new game state
    render()
    
    // Start game
    gameInterval = setInterval(snakeMovement, 300)
}

// to move snake with keyboard keys
document.addEventListener("keydown", (event) => {
     switch(event.key){

        case "ArrowLeft":
            if(dir !== "Right") nextDir = "Left"
            break

        case "ArrowRight":
            if(dir !== "Left") nextDir = "Right"
            break

        case "ArrowUp":
            if(dir !== "Down") nextDir = "Up"
            break

        case "ArrowDown":
            if(dir !== "Up") nextDir = "Down"
            break
    }
})
 
start.addEventListener("click", () => {
    startModal.style.display = "none"
    initializeGame()
    render()
    gameInterval = setInterval(snakeMovement, 300)
})

restart.addEventListener("click", () => {
    restartGame()
})