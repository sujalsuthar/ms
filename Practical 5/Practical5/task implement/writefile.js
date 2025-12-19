const fs = require("fs");

// Defining new user
let user = {
	name: "harleen kaur",
	age: 20,
	language: ["PHP", "Ruby", "JavaScript"]
};


// STEP 3: Writing to a file
fs.appendFile("user.json", JSON.stringify(user), err => {
	
	// Checking for errors
	if (err) throw err;

	console.log("Done writing"); // Success
});
