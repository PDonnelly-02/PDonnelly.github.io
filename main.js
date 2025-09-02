// IMAGE SWITCHER CODE

// Creating a variabel called "myImage"
const myImage = document.querySelector("img");

// Makes the image "click " able. Each time its clicked, switches between 2 images - "js_photo.png" to "firefox-icon.png"
myImage.addEventListener("click", () => {       // Adding a Arrow Function. Using the "click " event.
    const mySrc = myImage.getAttribute("src");  // Retrieves/Reads image's src attribute
    if (mySrc === "js_photo.png"){          // Conditional Statement. "if ". Checks if my current image is equal to (=== Equal value and data type) "js_photo.png".
        myImage.setAttribute("src", "firefox-icon.png");    // if yes, changes its to "firefox-icon.png" img.
    } else {                                          // If image is not "js_photo.png". 
        myImage.setAttribute("src", "js_photo.png")     // Sets it back to "js_photo.png" - toggle switch
    };
});


// PERSONALIZED WELCOME MESSAGE CODE


// Creating new variabels
let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

// Adding functionality - new Function
// Browser pop-up - "Please, enter your name"
// Users enters in NAME - ALICE
// NAME is saved in localStorage with the key " name"
// heading "myHeading" is updated with "Mozilla is cool, Alice "
// To retrieve it:  const storedName = localStorage.getItem("name");
function setUserName() {
    const myName = prompt("Please enter your name: ");  // New const vairable called "myName". prompt() function appears up on the screen.
    if (!myName) {  // If nyName has no value. Run "setUserName " from the start.
        setUserName();
    } else {     // If it does have value - then set it in the local storage & update the headings text.
    localStorage.setItem("name", myName);  // Code uses "Web Storage API" stores data in the browser to retrieve later. Stores data item called "name" - setting it to "myName" variable containting user input.
    myHeading.innerHTML = `Mozilla is cool, ${myName}`;     // Updates the h1 heading to a string content. **  Need to use back ticks for ${} placeholders **
    }                             
}

// Check: Has the user's name been saved before? 
// If no, Ask for it & Save it
// If yes, Use the stored neam to personalize the heading.

if(!localStorage.getItem("name")) {     // '!' negation operator checks id the " name" data item is not already stored in "localStorage "
    setUserName();      // If not, "setUserName() " function runs to create it.
}   else {
    let storedName = localStorage.getItem("name");    // If it exists, retrieve is using " localStorage.getItem("name") "
    myHeading.innerHTML = `Mozilla is cool, ${storedName}`;   // Heading "textContent" is then changed to teh "storedName " function
}

myButton.addEventListener("click", () => {
    setUserName();
});