Easy level 

// 1. Find the first h1 element on the main page.
$x('//h1')[0]

// 2. Find all images that have an 'alt' attribute.
$x('//img[@alt]')

// 3. Find the button with the text "Start forming a habit!".
$x('//button[contains(text(), "Start forming a habit!")]')


// 4. Check for the presence of a search icon on the webpage.
$x('//li[@class="search-icon"]/img[@alt="Internal search button"]').length > 0
$x('//li[@class="search-icon"]/img[@alt="Internal search button"]')

// 5. Check for the presence of checkboxes.
$x('//input[@type="checkbox"]').length > 0
$x('//input[@type="checkbox"]')

Medium level


Task 1
To find the first h1 element on the main page.
  document.evaluate('//h1[1]', document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;


Task 2
Find all images that have the 'alt' attribute. Output the message in the console "Found (number) images with the alt attribute."

var result = document.evaluate('//img[@alt]', document, null, XPathResult.ORDERED_NODE_SNAPSHOT_TYPE, null);
console.log("Found " + result.snapshotLength + " images with the alt attribute.");

Task 3

Find the button element with the text "Start forming a habit!". If an element with such text is not found, display a corresponding message. Output the message with numbers of buttons in the console.

*Check the accuracy of the number of buttons found. If you get an incorrect value, analyze why this happened. To do this, find the code for the required elements and, if necessary, modify your script.
var buttons = document.evaluate('//button[contains(text(), "Start forming a habit!")]', document, null, XPathResult.ORDERED_NODE_SNAPSHOT_TYPE, null);


if (buttons.snapshotLength === 0) {
    console.log("Element with such text is not found.");
} else {
    console.log("Found " + buttons.snapshotLength + " button(s) with text 'Start forming a habit!'.");
}


Task 4

Validate the presence and visibility of the site search icon on the webpage, and ensure the image associated with the search icon has the appropriate alt text and a source (src) path.
var searchIcon = document.evaluate('//li[contains(@class, "search-icon")]/img', document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;

if (searchIcon) {
    console.log("Search Icon Alt Text: " + searchIcon.getAttribute('alt'));
    console.log("Search Icon Src Path: " + searchIcon.getAttribute('src'));
} else {
    console.log("Иконка поиска все еще не найдена. Проверь вкладку Консоли.");
}
Task 5

Log in to your profile at https://www.greencity.cx.ua/#/profile.
Go to the profile editing page by clicking on the "Edit your profile" button.
Locate the checkboxes at the bottom of the page.
Check the state of each checkbox: determine whether they are checked or unchecked.
Display a message with the number of checked and unchecked checkboxes.
  var checkboxes = document.evaluate('//input[@type="checkbox"]', document, null, XPathResult.ORDERED_NODE_SNAPSHOT_TYPE, null);

var checkedCount = 0;
var uncheckedCount = 0;


for (var i = 0; i < checkboxes.snapshotLength; i++) {
    var item = checkboxes.snapshotItem(i);
    if (item.checked) {
        checkedCount++;
    } else {
        uncheckedCount++;
    }
}


console.log("Checked checkboxes: " + checkedCount);
console.log("Unchecked checkboxes: " + uncheckedCount);

Hard level

Task 6 *

Validate the website's ability to switch languages effectively.

Initiate a search to identify the user interface element designated for language toggling.
If the specified element is successfully pinpointed, activate it to attempt a language change.
Log the result in the console, specifying whether the language toggle element was detected.
Should the language alteration succeed, log the preceding and new language settings into the console for verification purposes.

let currentSpan = document.querySelector('.header_lang-switcher-wrp span');
let oldLang = currentSpan.textContent.trim();
console.log("Preceding language setting:", oldLang);


currentSpan.click();


setTimeout(() => {
 
    let options = Array.from(document.querySelectorAll('li.lang-option'));
    
   
    let targetOption = options.find(opt => opt.textContent.trim() !== oldLang);
    
    if (targetOption) {
        targetOption.click();
        
       
        setTimeout(() => {
            let newLang = document.querySelector('.header_lang-switcher-wrp span').textContent.trim();
            
            if (newLang !== oldLang && newLang !== "") {
                console.log("Language alteration status: SUCCESS");
            } else {
                console.error("Language alteration status: FAILED");
            }
            console.log("New language setting:", newLang);
        }, 1000);
        
    } else {
        console.error("Target language option element was not found.");
    }
}, 500);




  
