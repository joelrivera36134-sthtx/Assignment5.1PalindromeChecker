

function strings()
{
    // Get the value from the input field    
    var string1 = document.getElementById("initString").value;

   
    // variables to set up style for if/statements
    var wrgAnswr = document.getElementById("resultString");
    var rghtAns = document.getElementById("resultString");

       
    // the "split" creats an array of charachters of the inputed string" 
    var revStr =string1.split("");
   document.getElementById("resultString").innerHTML = " " + revStr;
   
   // reverse rearranges the split string in reverse
   revStr = revStr.reverse("");
   document.getElementById("resultString").innerHTML = " " + revStr;
   
   // join takes the array and joins back into a string.
   revStr = revStr.join("");
   document.getElementById("resultString").innerHTML = " " + revStr;
   
   //set up if and else statements for if inputs match the reverse string.
   if (revStr != string1)
   {
    document.getElementById("resultString").innerHTML = "Sorry this is not considered a Palindrome. Try Again!! 🤔 ";
    
    // when input is submitted will turn red with white font if does not match.
    document.body.style.backgroundColor = "Red";
    wrgAnswr.style.color = "white";
    
   }
    // when input is submitted will turn green if reverse matches input.
   else
   {
    document.getElementById("resultString").innerHTML = "Congradulations you're a Smart Cookie, This is a good example of a Palindrome!! HOORAY 🥳🙌";
     document.body.style.backgroundColor = "Green";
     rghtAns.style.color = "white";
   }
}
   // Function to reset the page to its original state
function resetPage() 
   {
    // Clear the input box
    document.getElementById("initString").value = "";
    // Clear the result message
    document.getElementById("resultString").innerHTML = "";
    
    // Reset the original state
    document.body.style.backgroundColor = "black";
    document.body.style.color = "whitesmoke";
   }



