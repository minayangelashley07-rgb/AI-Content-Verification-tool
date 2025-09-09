function checkLink() {
  const url = document.getElementById("urlInput").value.toLowerCase();
  const aiKeywords = ["ai", "artificialintelligence", "machinelearning", "chatgpt", "openai", "huggingface"];

  let found = aiKeywords.some(keyword => url.includes(keyword));

  if (found) {
    document.getElementById("result").innerText = "✅ This looks AI-related!";
  } else {
    document.getElementById("result").innerText = "❌ This does not seem AI-related.";
  }
}