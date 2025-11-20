       const passages = [
    "Suraj paschim mein dhalta hai, aasman ko kesariya aur gulabi rang se bhar deta hai.",
     "Jab shaam dhalti hai, taare timtimaane lagte hain, jaise aasman ka gehna ho.",
     "Ek mandir ki ghanti bajti hai, aur hawaa mein bhakti ka mahaul gungunata hai.",
     "Garam chai ki chuskiyon ke saath, baarish ka mazaa hi kuch aur hai.",
     "Banarasi ghat par aarti hoti hai, aur ganga ki lehron mein diye jhilmilate hain.",
     "A mango tree sways in the warm summer breeze, filling the air with its sweet fragrance.",
     "Himalaya ke pahaadon se guzarne wali thandi hawa mann ko shanti deti hai.",
     "Kashmir ke badam ke bagh me bahaar aate hi phool khil uthte hain.",
     "A cricket match in the streets, with children cheering and celebrating every run.",
     "Garam samose aur chutney ka swaad, shaam ki chai ke saath aur bhi behtareen lagta hai.",
     "Mumbai ki local train mein logon ki bheed, magar har chehra ek kahani ke saath.",
     "Jaipur ke mahalon ki shaan, itihaas ki kahaniyan sunaati hain.",
     "A fisherman rows his boat on the Ganges, as the rising sun paints golden streaks on the water.",
     "Bazaar mein golgappe khaane ka maza, doston ke saath aur bhi badh jaata hai.",
     "Ek sher Rajasthan ke registan mein shikaar ki talaash mein ghoom raha hai.",
     "In the lush green tea gardens of Assam, workers pluck fresh leaves with utmost care.",
     "Kolkata ki Durga Puja ka utsav, roshni aur bhakti se bharpur hota hai.",
     "A peacock dances gracefully in the monsoon rain, displaying its vibrant feathers.",
     "Dilli ke Chandni Chowk ki galiyan, swaadisht khane se bhari hoti hain.",
     "Under the Banyan tree, an old man narrates folk tales to an eager group of children."
 ];
 let p1 = document.getElementById("p1");
 let btn1 = document.getElementById("btn1");
 let btn2 = document.getElementById("btn2");
 let btn3 = document.getElementById("btn3");
 let btn4 = document.getElementById("btn4");
 let timerDisplay = document.getElementById("time").getElementsByTagName("p")[0];
 let texttyped = document.getElementById("input");
 let wordspersec = document.getElementById("wordspersec");
 let accuracy = document.getElementById("accuracy");
 let submitBtn = document.getElementById("submitBtn");
 let heading = document.getElementById("firstheading")
 let main = document.getElementById('main');
 let body = document.getElementById("body");
 let mainheading = document.getElementById("mainheading");
 let topcontain = document.getElementById("topcontain");
 let timer;
 let pausedTime = 0;
 let startTime = 0;
 let elapsedTime = 0;
 let isPaused = false;
 let passage = [];
 
 // Initial settings
 texttyped.disabled = true;
 btn2.disabled = true;
 btn3.disabled = true;
 btn2.style.cursor = "not-allowed";
 btn3.style.cursor = "not-allowed";
 btn2.style.display = "none";
 btn3.style.display = "none";
 submitBtn.style.display = "none";
 texttyped.style.color="black";
 texttyped.style.fontWeight="bold";
 texttyped.style.marginLeft="25px";
 heading.style.textAlign="center";
 
 // Create the modal element for results
 let resultModal = document.createElement("div");
 resultModal.id = "resultModal";
 resultModal.style.display = "none";
 resultModal.style.position = "absolute";
 resultModal.style.top = "50%";  // Center vertically
 resultModal.style.left = "50%";  // Center horizontally
 resultModal.style.transform = "translate(-50%, -50%)";
 resultModal.style.padding = "20px";
 resultModal.style.background="linear-gradient(135deg, #232526, #414345)";
 resultModal.style.backgroundSize="300% 300%";
 resultModal.style.animation="div1back 4s infinite,div1effect 4s infinite";
 main.style.animation="enterani 1s ease-out forwards";
 resultModal.style.color = "white";  // White text
 resultModal.style.fontFamily = "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";
 resultModal.style.fontSize = "20px";  // Font size
 
 
 // Set maximum width and height based on #main dimensions
 let mainDiv = document.getElementById("main");
 let mainWidth = mainDiv.clientWidth - 40; // Adjust for padding
 let mainHeight = mainDiv.clientHeight - 40; // Adjust for padding
 
 resultModal.style.width = mainWidth + "px";
 resultModal.style.height = "350px";
 resultModal.style.maxWidth = mainWidth + "px";
 resultModal.style.maxHeight = "380px";
 resultModal.style.overflow = "auto"; // Add scrollbars if necessary
 // resultModal.style.animation="enterani .5s ease-out forwards";
 // Set up the modal content
 resultModal.innerHTML = `
     <h2 style="font-family:serif; font-size:50px">Typing Test Results</h2>
     <p id="modalTime" style="font-size:30px; font-family:Georgia, serif; text-align:center"></p>
     <p id="modalWPM" style="font-size:30px; font-family:Georgia, serif; text-align:center"></p>
     <p id="modalAccuracy" style="font-size:30px; font-family:Georgia, serif; text-align:center"></p>
 `;
 
 document.body.appendChild(resultModal);
 
 function closeModal() {
     resultModal.style.display = "none";
     btn1.style.display = "block";
     btn2.disabled = true;
     btn3.disabled = false;
     submitBtn.style.display = "none";
     btn4.style.display="initial";
     
 }
 
 // Show the result modal with the close button (btn4)
 function showResults() {
     // Match result modal dimensions to #div1
     const div1 = document.getElementById("div1");
     resultModal.style.width = div1.clientWidth + "px";
     resultModal.style.height = div1.clientHeight + "px"; // Set modal height to match div1
     resultModal.style.marginTop = "55px";
     resultModal.style.borderRadius = "10px";
     // main.style.animation="enterani 1s ease-out forwards";
     
 
     // Display the time, WPM, and accuracy in the modal
     document.getElementById("modalTime").textContent = timerDisplay.textContent;
     document.getElementById("modalWPM").textContent = `WPM: ${wps()}`;
     document.getElementById("modalAccuracy").textContent = `Accuracy: ${calculateAccuracy()}`;
     document.getElementById("modalTime").style.marginTop = "20px";
     document.getElementById("modalWPM").style.marginTop = "20px";
     document.getElementById("modalAccuracy").style.marginTop = "20px";
     document.getElementById("modalTime").style.fontFamily = "sans-serif";
     document.getElementById("modalWPM").style.fontFamily = "sans-serif";
     document.getElementById("modalAccuracy").style.fontFamily = "sans-serif";
 
     // Move "Close" button (btn4) inside the modal and display it
     resultModal.appendChild(btn4);
     btn4.style.display = "block";
 
     // Show the result modal
     resultModal.style.display = "block";
 
     // Hide other buttons
     document.querySelectorAll('.button').forEach(button => {
         if (button !== btn4) button.style.display = 'none';
     });
 
     // Center-align the Close button
     btn4.style.margin = "20px auto 0";  // Top margin for spacing from content
     btn4.style.display = "block";
     btn4.style.width = "100px";  // Optional: set a specific width if needed
     btn4.style.textAlign = "center";
 }
 
 // Close button functionality to hide the modal
 btn4.addEventListener("click", function () {
     resultModal.style.display = "none";  // Hide the modal
     btn1.style.display = "block";  // Show the Start button again
     btn2.disabled = true;
     btn3.disabled = true;
     submitBtn.style.display = "none";
     btn4.style.display = "none";  // Hide the Close button
     texttyped.value = "";
     timerDisplay.textContent = `Time`;
     clearInterval(timer);
     heading.style.display = "flex";
     heading.style.justifyContent = "center";
     p1.textContent=`Press "Start" to begin the test`;
     main.style.display="flex";
     location.reload();
 });
 
 
 // Function to display the total time taken in the timer display
 function displayTimeTaken() {
     const totalTimeTaken = timetaken();
     const minutes = Math.floor(totalTimeTaken / 60);
     const seconds = Math.floor(totalTimeTaken % 60);
     const milliseconds = ((totalTimeTaken % 1) * 100).toFixed(0);
     timerDisplay.textContent = `Time Taken: ${minutes}:${seconds < 10 ? '0' : ''}${seconds}.${milliseconds < 10 ? '0' : ''}${milliseconds}`;
 }
 
 // Start button functionality
 btn1.addEventListener("click", function () {
     passage = passages[Math.floor(Math.random() * passages.length)];
     p1.innerHTML = passage;
     btn1.style.display = "none";
     btn2.disabled = false;
     btn3.disabled = false;
     submitBtn.style.display = "block";
     texttyped.disabled = false;
     startTimer();
     starttime = new Date();
 
     btn2.style.display = "initial";
     btn3.style.display = "initial";
 
     btn2.style.cursor = "pointer";
     btn3.style.cursor = "pointer";
     submitBtn.style.cursor = "pointer";
     heading.style.display="none";
     p1.style.fontSize="25px";
    
     
 });
 // When starting a new game, reset elapsedTime
 btn1.addEventListener("click", function () {
     // Reset the elapsed time when a new test is started
     elapsedTime = 0;
     // ... (existing code remains unchanged)
 });
 
 btn1.addEventListener("click",function(){
     texttyped.focus();
 })
 
 btn2.addEventListener("click", function () {
     if (isPaused) {
         // Resume the timer
         btn2.innerHTML = '<span>Pause</span>';
         isPaused = false;
         startTimer();  // Start timer again without resetting elapsed time
     } else {
         // Pause the timer
         btn2.innerHTML = '<span>Resume</span>';
         isPaused = true;
         clearInterval(timer);  // Stop the timer
 
         // Save paused time for later resumption
         pausedTime = elapsedTime;
     }
     texttyped.disabled = isPaused;
     btn2.style.backgroundColor = isPaused ? 'gray' : 'blue';
     btn2.style.cursor = isPaused ? 'not-allowed' : 'pointer';
 });
 
 btn2.addEventListener("click",function(){
     if(!isPaused)
     {
         texttyped.focus();
     }
 })
 
 btn3.addEventListener("click", function () {
     texttyped.value = "";
     timerDisplay.textContent = `Time`;
     elapsedTime = 0;
     clearInterval(timer);
     btn1.style.display = "block";
     btn2.disabled = true;
     btn3.disabled = true;
     submitBtn.style.display = "none";
     btn2.style.display = "none";
     btn3.style.display = "none";
     p1.textContent=`Press "Start" to begin the test`;
     // Center-align heading
     heading.style.display = "flex";
     heading.style.justifyContent = "center";  // Centers heading horizontally
     location.reload();
 });
 
 // submit button colors
 function subback(){
     submitBtn.style.backgroundColor= "white";
 }
 
 //center function
 function centerResultModal() {
     let resultModal = document.getElementById("resultModal");
     
     // Get viewport dimensions
     let viewportWidth = window.innerWidth;
     let viewportHeight = window.innerHeight;
 
     // Get modal dimensions
     let modalWidth = resultModal.offsetWidth;
     let modalHeight = resultModal.offsetHeight;
 
     // Calculate center position
     let centerX = (viewportWidth - modalWidth) / 2;
     let centerY = (viewportHeight - modalHeight) / 2;
 
     // Set position dynamically
     resultModal.style.position = "absolute";
     resultModal.style.left = centerX + "px";
     resultModal.style.top = centerY + "px";
 }
 // Submit button functionality
 submitBtn.addEventListener("click", function () {
    
     endtime = new Date();
     clearInterval(timer);
     texttyped.disabled = true;
     displayTimeTaken();
     showResults();
     btn4.style.display="inital";
     main.style.display="none";
     topcontain.style.animation = "enterani 1s ease-out forwards";
     resultModal.style.animation="enterani 1s ease-out forwards,div1effect 4s infinite";
     // resultModal.style.position="absolute";
     // resultModal.style.top="100px";
     // resultModal.style.marginLeft="-250px";
     resultModal.style.display = "block";
     centerResultModal();  // Center the modal dynamically
   
     // Ensure resultModal also gets the animation (if needed)
     //  resultModal.style.animation = "enterani 1s ease-out forwards";
     
     });
 
 texttyped.addEventListener("input", function () {
     if (passageequal(texttyped.value, passage)) {
         clearInterval(timer);
         endtime = new Date();
         displayTimeTaken();
         texttyped.disabled = true;
         main.style.visibility="hidden";
         showResults();
     }
     
 });
 
 function startTimer() {
     startTime = Date.now() - pausedTime;  // Adjust start time by paused time
     timer = setInterval(() => {
         const currentTime = Date.now();
         elapsedTime = currentTime - startTime;  // Calculate total elapsed time since start
 
         // Calculate minutes, seconds, and milliseconds
         const seconds = Math.floor((elapsedTime / 1000) % 60);
         const minutes = Math.floor((elapsedTime / (1000 * 60)) % 60);
         const milliseconds = Math.floor((elapsedTime % 1000) / 10);
 
         // Update timer display
         timerDisplay.textContent = `Time: ${minutes}:${seconds < 10 ? '0' : ''}${seconds}.${milliseconds < 10 ? '0' : ''}${milliseconds}`;
 
         // Update real-time metrics
         updateRealTimeMetrics();
     }, 10); // Interval set to 10 ms for real-time updates
 }
 function getWordCount() {
     return texttyped.value.trim().split(/\s+/).filter(Boolean).length;
 }
 
 function timetaken() {
     return (endtime - starttime) / 1000;
 }
 
 function wps() {
     const totalTimeTaken = timetaken();
     return totalTimeTaken > 0 ? (getWordCount() / totalTimeTaken * 60).toFixed(2) : 0;
 }
 
 function calculateAccuracy() {
     const typedText = texttyped.value.trim();
     const passageText = passage.trim();
 
     let correctChars = 0;
 
     for (let i = 0; i < typedText.length; i++) {
         if (typedText[i] === passageText[i]) {
             correctChars++;
         }
     }
 
     let totalChars = passageText.length;
     let accuracy = (correctChars / totalChars) * 100;
 
     return accuracy.toFixed(2) + "%";
 }
 
 
 // Attach real-time checking to the input field
 document.getElementById("input").addEventListener("input", calculateAccuracy);
 
 
 
 
 function passageequal(passage1, passage2) {
     return passage1.toLowerCase().replace(/\s+/g, " ").trim() === passage2.toLowerCase().replace(/\s+/g, " ").trim();
 }
 // Existing code remains the same...
 
 // Event listener for real-time typing check
 texttyped.addEventListener("input", function () {
     const typedText = texttyped.value;
     let formattedText = '';
     
     // Loop through each letter to apply color based on correctness
     for (let i = 0; i < passage.length; i++) {
         if (i < typedText.length) {
             // Compare each letter typed with the corresponding letter in the passage
             if (typedText[i] === passage[i]) {
                 // Correctly typed letters appear in green
                 formattedText += `<span style="color: green;">${passage[i]}</span>`;
             } else {
                 // Incorrectly typed letters appear in red
                 formattedText += `<span style="color: red;">${passage[i]}</span>`;
             }
         } else {
             // Remaining letters remain in default color
             formattedText += `<span>${passage[i]}</span>`;
         }
     }
 
     // Update the passage display with formatted text
     p1.innerHTML = formattedText;
 });
 
 // Modify texttyped event listener to show real-time metrics and color-coded characters
 texttyped.addEventListener("input", function () {
     updateRealTimeMetrics();  // Update WPM, accuracy, and typed character colors
 
     if (passageequal(texttyped.value, passage)) {
         clearInterval(timer);
         endtime = new Date();
         displayTimeTaken();
         texttyped.disabled = true;
         showResults();  // Show final results when passage is completed
     }
 });
 
 document.addEventListener("DOMContentLoaded", function () {
     const themeToggle = document.getElementById("themeToggle");
     const body = document.getElementById("body");
 
     // Function to update icon based on theme
     function updateIcon(theme) {
         if (theme === "dark-mode") {
             themeToggle.innerHTML = "🌙"; // Moon icon for dark mode
         } else if (theme === "color-mode") {
             themeToggle.innerHTML = "🌈"; // Palette icon for color mode
         } else {
             themeToggle.innerHTML = "☀️"; // Sun icon for light mode
         }
     }
 
     // Check stored theme and apply it
     const savedTheme = localStorage.getItem("theme");
     if (savedTheme) {
         body.classList.add(savedTheme);
     }
     updateIcon(savedTheme || ""); // Update icon based on stored theme
 
     themeToggle.addEventListener("click", function () {
         if (body.classList.contains("dark-mode")) {
             body.classList.remove("dark-mode");
             body.classList.add("color-mode");
             localStorage.setItem("theme", "color-mode");
             updateIcon("color-mode");
         } else if (body.classList.contains("color-mode")) {
             body.classList.remove("color-mode");
             localStorage.setItem("theme", ""); // Default Light Mode
             updateIcon("");
         } else {
             body.classList.add("dark-mode");
             localStorage.setItem("theme", "dark-mode");
             updateIcon("dark-mode");
         }
     });
 });
 
 
 function toggleMenu() {
     const navLinks = document.querySelector(".nav-links");
 
     // Toggle the active class for animation
     navLinks.classList.toggle("active");
 
     // Animate the menu (if opening, slide down)
     if (navLinks.classList.contains("active")) {
         navLinks.style.maxHeight = navLinks.scrollHeight + "px"; // Expand smoothly
     } else {
         navLinks.style.maxHeight = "0px"; // Collapse smoothly
     }
 }
 
 
 // test page logic
 document.addEventListener("DOMContentLoaded", function () {
     // Check if the user was redirected from the test page
     const params = new URLSearchParams(window.location.search);
     if (params.get("fromTest") === "true") {
         setTimeout(() => {
             const startButton = document.getElementById("btn1");
             if (startButton) {
                 startButton.click(); // Auto-click Start button
             }
         }, 500);
     }
 });
 
 // close button reload
  // Prevent close button from reloading the page
  const closeButton = document.getElementById("btn4");
  if (closeButton) {
      closeButton.addEventListener("click", function (event) {
          event.preventDefault(); // Stops any unwanted reload
          window.location.href = "index.html"; // Redirects safely
      });
  }
 
  function startTimer() {
     startTime = Date.now() - pausedTime;  // Adjust start time by paused time
     timer = setInterval(() => {
         const currentTime = Date.now();
         elapsedTime = currentTime - startTime;  // Calculate total elapsed time since start
 
         // Calculate minutes, seconds, and milliseconds
         const seconds = Math.floor((elapsedTime / 1000) % 60);
         const minutes = Math.floor((elapsedTime / (1000 * 60)) % 60);
         const milliseconds = Math.floor((elapsedTime % 1000) / 10);
 
         // Update the timer display
         timerDisplay.textContent = `Time: ${minutes}:${seconds < 10 ? '0' : ''}${seconds}.${milliseconds < 10 ? '0' : ''}${milliseconds}`;
 
         // Update real-time accuracy
         accuracy.textContent = `Accuracy: ${calculateAccuracy()}`;
     }, 100);
 }
 
 // Update accuracy in real-time as the user types
 texttyped.addEventListener("input", function () {
     accuracy.textContent = `Accuracy: ${calculateAccuracy()}`;
 
     if (passageequal(texttyped.value, passage)) {
         clearInterval(timer);
         endtime = new Date();
         displayTimeTaken();
         texttyped.disabled = true;
         main.style.visibility = "hidden";
         showResults();
     }
 });
 