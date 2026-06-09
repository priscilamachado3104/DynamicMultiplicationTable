
/*
  File: script.js
  Priscila Machado, UMass Lowell Computer Science, priscila_machado@student.uml.edu
  Copyright (c) 2025 by Priscila Machado. All rights reserved.
  Created: Jun, 8th, 2026.
  Description: JavaScript for the Dynamic Multiplication Table single-page app.
               Reads four integer inputs (min and max for rows and columns) from the
               HTML form, validates them, and dynamically builds an HTML multiplication
               table injected into the page without reloading.
 */


function readValues() {
    // retrieve the values from user. (converting them to integers using parseInt)
    var minCol = parseInt(document.getElementById("Mincolumn").value);
    var maxCol = parseInt(document.getElementById("Maxcolumn").value);
    var minRow = parseInt(document.getElementById("Minrow").value);
    var maxRow = parseInt(document.getElementById("Maxrow").value);

    // console displays the values read from the input fields for debugging purposes
    console.log("Min Column:", minCol);
    console.log("Max Column:", maxCol);
    console.log("Min Row:", minRow);
    console.log("Max Row:", maxRow);


    var container = document.getElementById("tableContainer"); // to display the table( var definition)
    var errorContainer = document.getElementById("errorContainer"); // var definition to display error messages
    var table = "<table>";
    var col;
    var row;

    //var calling
    errorContainer.innerHTML = ""; // to display error messages
    container.innerHTML = ""; // to erase the previous table before writing again

    // error handling for min column greater than max column
    if(minCol > maxCol) {
        errorContainer.innerHTML = "<p class='error'>Error:Minimum column value cannot be greater than maximum column value.</p>";
        return;

    }

    // error handling for min row greater than max row
    if(minRow > maxRow) {
        errorContainer.innerHTML = "<p class='error'>Error: Minimum row value cannot be greater than maximum row value.</p>";
        return;
    }

    // error handling for non numbers
    if (isNaN(minCol) || isNaN(maxCol) || isNaN(minRow) || isNaN(maxRow)) {
        errorContainer.innerHTML = "<p class='error'>Error:All four fields must be filled in with valid numbers.</p>";
        return;
    }
    // blocks values outside -50 to 50
    if (minCol < -50 || maxCol > 50 || minRow < -50 || maxRow > 50) {
        errorContainer.innerHTML = "<p class='error'>Error: Values must be between -50 and 50.</p>";
        return;
    }

    // table header
    table += "<tr>"
    table += "<th></th>";
    for (col = minCol; col <= maxCol; col++) {
        table += "<th>" + col + "</th>";
    }
    table += "</tr>";

    //  table rows
    for (row = minRow; row <= maxRow; row++) {
        table += "<tr><th>" + row + "</th>";
        for (col = minCol; col <= maxCol; col++) {
            table += "<td>" + (row * col) + "</td>";
        }
        table += "</tr>";
    }

    table += "</table>";
    container.innerHTML = table; // shows the table in the screen(call the table var)

    

}