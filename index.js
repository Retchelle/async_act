//Part 1: Async Warm-up
console.log("First message");

setTimeout(() => {
 console.log("Second message (after 2 seconds)");
}, 2000);

console.log("Third message");


// //Part 2: Fetching Data with Promises
document.getElementById("getDogPromise").addEventListener("click", () => {
 fetch("https://dog.ceo/api/breeds/image/random")
   .then(response => response.json())
   .then(data => {
     console.log("Dog image URL (Promises):", data.message); 
     document.getElementById("resultPromise").innerHTML = 
       `<img src="${data.message}" alt="Random Dog" width="300">`;
   })
   .catch(error => console.error("Error:", error));
});


//Part 3: Using Async/Await
async function getDogAsync() {
 try {
   let response = await fetch("https://dog.ceo/api/breeds/image/random");
   let data = await response.json();
   console.log("Dog image URL (Async/Await):", data.message);
   document.getElementById("resultAsync").innerHTML =
     `<img src="${data.message}" alt="Random Dog" width="300">`;
 } catch (error) {
   console.error("Error:", error);
 }
}

document.getElementById("getDogAsync").addEventListener("click", getDogAsync);



