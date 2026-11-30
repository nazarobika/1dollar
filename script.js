const wallet = document.getElementById("wallet").textContent.trim();
const copyButton = document.getElementById("copy-wallet");
const copyStatus = document.getElementById("copy-status");

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(wallet);
    copyStatus.textContent = "wallet address copied";
  } catch {
    copyStatus.textContent = "copy unavailable — press and hold the address to copy it";
  }
});
