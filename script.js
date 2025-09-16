let highestBid = 0;
let highestBidder = "";
let history = [];

function placeBid(user) {
  const bidInput = document.getElementById(`user${user}Bid`);
  const bid = parseFloat(bidInput.value);

  if (!bid || bid <= 0) {
    alert("Please enter a valid bid amount.");
    return;
  }

  history.unshift(`User ${user} placed a bid of $${bid}`);
  updateHistory();

  if (bid > highestBid) {
    highestBid = bid;
    highestBidder = `User ${user} with $${bid}`;
    document.getElementById("highestBidder").textContent = highestBidder;
  }

  bidInput.value = "";
}

function updateHistory() {
  const historyDiv = document.getElementById("bidHistory");
  historyDiv.innerHTML = history.map(item => `<p>${item}</p>`).join("");
}

function resetBidding() {
  highestBid = 0;
  highestBidder = "";
  history = [];
  document.getElementById("highestBidder").textContent = "No bids placed yet";
  document.getElementById("bidHistory").textContent = "No bids to display";
  document.getElementById("user1Bid").value = "";
  document.getElementById("user2Bid").value = "";
}
