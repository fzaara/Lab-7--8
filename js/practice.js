// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Example of using it (you can delete this line):
show("Warm-up page is working");

// Task 1: Variables

const name="Zaara";
const city="Toronto";

let visits = 0;   //Creates a variable starting at zero.//

visits = visits + 1; //Increases visits by one.//

show(`Hello, ${name} from ${city}. Visits: ${visits}.`);

// Task 2: Function and if (ticketLabel)

function ticketLabel(age) {
  if (age < 12) {
    return "Child";
  } else if (age < 65) {
    return "Adult";
  } else {
    return "Senior";
  }
}


// Task 3: Array of places

const places = ["Toronto", "Vancouver", "Montreal", "Calgary", "Ottawa"];

show (`Number of places: ${places.length}`);  //show the number of places in the array.//


show (`Last place: ${places[places.length - 1]}`);  //show the last place in the array.//

//display every place in the array using a loop.//
for (const place of places) { 
  show (place);  //show each place in the array.//
}

// Task 4: Array of objects

const cafeItems = [
  { title: "Latte", category: "Drinks", price: 4 },
  { title: "Croissant", category: "Snacks", price: 3 },
  { title: "Sandwhich", category: "Meal", price: 8 },
  { title: "Tea", category: "Drinks", price: 2 },
];

//Display each title & price//
for (const item of cafeItems) {
  show(`${item.title}: $${item.price}`);
}



// Task 5: Function with a loop (totalPrice)=> Calculate the total price of all items//

function totalPrice(items) {
  let total = 0; 
  for (const item of items) { 
    total += item.price; //Add the price of each item to the total.//
  }
  return total; //Return the total price.//
}
