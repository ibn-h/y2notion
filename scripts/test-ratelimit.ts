async function testRateLimit() {
  for (let i = 1; i <= 12; i++) {
    const response = await fetch(
      "http://localhost:3000/api/youtube-to-markdown",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: "https://www.youtube.com/watch?v=TBIjgBVFjVI",
        }),
      },
    );

    console.log(`Request ${i}: ${response.status}`);
  }
}

testRateLimit();
