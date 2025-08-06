const checkButton = document.getElementById("check-btn");
const inputText = document.getElementById("text-input");
const result = document.getElementById("result");

//remove none character from palindrome
const removeExtra = () =>{
  return inputText.value.toLowerCase().replace(/[^a-z0-9]/g,"");  
}

//check if it is a palindrome
const checkPalin = (inputText) => {
  const cleanInput = removeExtra(inputText.value);
  const reverseInput = cleanInput.split("").reverse().join(""); 
  return cleanInput === reverseInput;
}

checkButton.addEventListener("click", function() {
  if (inputText.value === "") {
    alert("Please input a value"); 
  }
  const isPalindrome = checkPalin(inputText);
  
  if (isPalindrome) {
    return result.innerHTML = `<span>${inputText.value}</span> is a palindrome`;
  } else {
    return result.innerHTML = `<span>${inputText.value}</span> is not a palindrome`;
  }
}); 