document.getElementById("save").addEventListener("click", () => {
  const data = {
    usn: document.getElementById("usn").value,
    day: document.getElementById("day").value,
    month: document.getElementById("month").value,
    year: document.getElementById("year").value,
    verType: document.getElementById("verType").value,
    last4: document.getElementById("last4").value
  };

  chrome.storage.local.set({ bnmit: data }, () => {
    alert("Saved!");
  });
});