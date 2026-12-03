// Lab 7: Campus Cafe page (index.html). Test after each step.
// If you use an AI tool, describe how you used it in a comment here.

//I used AI to confirm if the 'save' button and counter function was working fine, had some issues with it. But I understand the functions for majority of the code now.//

// PART B: CHANGE THE PAGE
// - Set the h1 (#pageTitle) text to a title of your choice.
const pageTitle = document.querySelector("#pageTitle"); //finds the element with the ID of pagetitle //
pageTitle.textContent = "Campus Cafe";
// - Hide note button (#noteBtn): toggle the class d-none on #note,
//   change the button text between "Hide note" and "Show note",
//   and update aria-expanded.

const note = document.querySelector("#note"); //finds the element with the ID of note //
const noteBtn = document.querySelector("#noteBtn"); //finds the element with the ID of noteBtn //

noteBtn.addEventListener("click", () =>{
    const isHidden = note.classList.toggle("d-none"); //toggles the class d-none on #note //
    noteBtn.textContent = isHidden ? "Show note" : "Hide note"; //changes button text//
    noteBtn.setAttribute("aria-expanded", !isHidden); //updates aria-expanded attribute//
});

// - Dark mode button (#themeBtn): switch data-bs-theme on <html>
//   between "light" and "dark", change its text, and update aria-pressed.

const themeBtn = document.querySelector("#themeBtn"); 

themeBtn.addEventListener("click", function() {  

  const currentTheme = document.documentElement.getAttribute("data-bs-theme");

  if (currentTheme === "light") {
    document.documentElement.setAttribute("data-bs-theme", "dark");
    themeBtn.textContent = "Light Mode";
    themeBtn.setAttribute("aria-pressed", "true");

  } else {
    document.documentElement.setAttribute("data-bs-theme", "light");
    themeBtn.textContent = "Dark Mode";
    themeBtn.setAttribute("aria-pressed", "false");
  }

});



// PART C: CARDS FROM THE ARRAY

const tourList = document.querySelector("#tourList"); 
// - priceLabel(price): "Free" if 0, "Under $5" if less than 5, else "$" + price.
function priceLabel(price) {
    if (price === 0) {
        return "Free";
    } else if (price < 5) {
        return "Under $5";
    } else {
        return "$" + price;
    }
}

// - cardHTML(item): returns the HTML for one card
//   (col-12 md:col-6 lg:col-4, card h-100, card-body).
//   It shows title, category, priceLabel(price) and a Save button with
//   class "save-btn", a data-id, and aria-pressed="false".

function cardHTML(item) { //Recieves an item object as a parameter and returns the HTML for one card.//
    return `
    <div class="col-12 col-md-6 col-lg-4 mb-4">
        <div class="card h-100">
            <div class="card-body">
                <h3 class="card-title">${item.title}</h3>
                <p>${item.category}</p>
                <p>${priceLabel(item.price)}</p>
                <button 
                type="button"
                class="save-btn" 
                data-id="${item.id}"
                aria-pressed="false">
                Save
                </button>
            </div>
        </div>
    </div>
    `;
}

// - Draw the cards into #tourList with map and join.

tourList.innerHTML = items.map(cardHTML).join(""); //draws the cards into #tourList with map and join//


// - Save buttons toggle is-saved, the text Save / Saved and aria-pressed.
//   #savedCount always shows how many items are saved.


// Task 5: Handle all Save buttons and update the counter

// Handle Save button clicks and update the saved counter
const savedCount = document.querySelector("#savedCount");

let savedTotal = 0;

tourList.addEventListener("click", function(event) {

    const btn = event.target.closest(".save-btn");

    if (!btn) {
        return;
    }

    const isSaved = btn.classList.toggle("is-saved");

    btn.textContent = isSaved ? "Saved" : "Save";

    btn.setAttribute("aria-pressed", isSaved);

    savedTotal = isSaved ? savedTotal + 1 : savedTotal - 1;

    savedCount.textContent = savedTotal;

});

// PART D: FILTER AND SEARCH
// - Two state variables: activeCategory and query.

let activeCategory = "ALL";
let query = "";

// - One update() function: filter the items, draw them, update #count.

const searchBox = document.querySelector("#searchBox");
const count = document.querySelector("#count");

function update() {
    const filteredItems = items.filter(item => {
        const matchesCategory = activeCategory === "ALL" || item.category === activeCategory;
        const matchesQuery = item.title.toLowerCase().includes(query.toLowerCase());
        return matchesCategory && matchesQuery;
    });

}
// - Category buttons (.filter-btn) set activeCategory, move is-active and aria-pressed.

const textContent = `Showing ${filteredItems.length} of ${items.length} items`;

 if (filteredItems.length === 0) {

        tourList.innerHTML = "<p>No items match your search.</p>";

    } else {

        tourList.innerHTML = filteredItems.map(cardHTML).join("");

    }

update();

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(btn => {

    btn.addEventListener("click", function() {

        activeCategory = btn.dataset.category;

        // Update the active button
        filterButtons.forEach(b => {

            const isActive = b === btn;

            b.classList.toggle("is-active", isActive);

            b.setAttribute("aria-pressed", isActive);

        });

        update();

    });

});


searchBox.addEventListener("input", function() { //listens for input event on the search box//

    query = searchBox.value.toLowerCase();

    update();

});


tourList.addEventListener("click", function(event) {

    const btn = event.target.closest(".save-btn");

    if (!btn) {
        return;
    }

    const id = Number(btn.dataset.id);

    const isSaved = btn.classList.toggle("is-saved");

    btn.textContent = isSaved ? "Saved" : "Save";

    btn.setAttribute("aria-pressed", isSaved);

    if (isSaved) {

        savedIds.push(id);

    } else {

        savedIds.splice(savedIds.indexOf(id), 1);

    }

    savedCount.textContent = savedIds.length;

});




