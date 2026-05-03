// Selectors
const boxes = document.querySelectorAll(".box");
const resetBtn = document.querySelector("#reset-btn");
const newGameBtn = document.querySelector("#new-btn");
const msgContainer = document.querySelector(".msg-container");
const msg = document.querySelector("#msg");

// State
let turnO = true; // O starts
let count = 0;

// Winning patterns and their indices
const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

// Initialize - ensure boxes are clean and listeners are active
const init = () => {
  turnO = true;
  count = 0;
  msgContainer.classList.add("hide");
  msg.innerText = "";
  boxes.forEach((box, idx) => {
    box.innerText = "";
    box.disabled = false;
    box.classList.remove("win");
    // Remove old listeners by cloning and replacing (prevents duplicate handlers if init called again)
    const newBox = box.cloneNode(true);
    box.parentNode.replaceChild(newBox, box);
  });

  // Re-query the boxes NodeList to get the fresh nodes
  attachBoxListeners();
};

// Attach click listeners to the boxes (fresh elements)
const attachBoxListeners = () => {
  const freshBoxes = document.querySelectorAll(".box");
  freshBoxes.forEach((box, index) => {
    box.addEventListener("click", () => {
      // place mark
      box.innerText = turnO ? "O" : "X";
      box.disabled = true;
      count++;
      // check winner
      const winnerPattern = checkWinner();
      if (winnerPattern) {
        const winnerMark = boxes[winnerPattern[0]].innerText || freshBoxes[winnerPattern[0]].innerText;
        showWinner(winnerMark, winnerPattern);
        return;
      }
      if (count === 9) {
        gameDraw();
        return;
      }
      // switch turn
      turnO = !turnO;
    });
  });
};

// show draw
const gameDraw = () => {
  msg.innerText = "Game was a Draw.";
  msgContainer.classList.remove("hide");
  disableBoxes();
};

// disable all boxes
const disableBoxes = () => {
  document.querySelectorAll(".box").forEach((b) => (b.disabled = true));
};

// highlight winner and show message
const showWinner = (winner, pattern) => {
  msg.innerText = `Congratulations, Winner is ${winner}`;
  msgContainer.classList.remove("hide");
  // highlight boxes that matched the pattern
  pattern.forEach((i) => {
    const b = document.querySelectorAll(".box")[i];
    if (b) {
      b.classList.add("win");
      b.disabled = true;
    }
  });
  disableBoxes();
};

// returns the winning pattern array (e.g. [0,1,2]) or null
const checkWinner = () => {
  const currentBoxes = document.querySelectorAll(".box");
  for (const pattern of winPatterns) {
    const [a, b, c] = pattern;
    const valA = currentBoxes[a].innerText;
    const valB = currentBoxes[b].innerText;
    const valC = currentBoxes[c].innerText;
    if (valA !== "" && valA === valB && valB === valC) {
      return pattern;
    }
  }
  return null;
};

// Buttons
newGameBtn.addEventListener("click", init);
resetBtn.addEventListener("click", init);

// run initial setup
init();
