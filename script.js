document.getElementById("getDog").addEventListener("click", async () => {
    try {
      const response = await fetch("https://dog.ceo/api/breeds/image/random");
      const data = await response.json();
      console.log("Dog Image URL:", data.message); 
      document.getElementById("myDogImage").src = data.message;
    } catch (error) {
      console.error("Error fetching dog image:", error);
    }
  });

