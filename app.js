  var email=prompt("Enter your email.")
           if(email.includes("@")&& email.slice(-4).includes(".")){
            alert("Valid Email.")
           }else{alert("InValid Email.")}

           //Task 2
           let sentence=prompt("Enter a sentence")
           let words=sentence.split(" ")
           let capitalizedWords=[]

           for(var i=0 ; i<words.length ; i++){
            let word=words[i];
            let first=word[0].toUpperCase();
            let rest=word.slice(1)
            capitalizedWords.push(first+rest)
           }
           let result= capitalizedWords.join(" ")
           alert(result)

           //Task 3
           let array=["1" ,"2" ,"3" , "3" , "4" ,"5" ,"5" , "5" , "6" ,"6" ,"7" , "8" , "9" ,"9" ,"9" , "10" , "10" ,]
           alert("This is an array with some repeated value " + array)
           let uniqueArr=[]
           for(var i=0 ; i < array.length ; i++){
          if(!uniqueArr.includes(array[i])){
            uniqueArr.push(array[i])
          }
           }
           alert("This is the array which does not have repeated values\n " +uniqueArr)

           //Task 5
           let search=prompt("Enter a name in lowercase from the below list: \ntalbiya,saad,fatima")
     
           if(search==="talbiya"){
            alert("Talbiya,talbiya,TALBIYA")
           }else if(search==="saad"){
            alert("Saad,saad,SAAD")
           }else if(search==="fatima"){
            alert("Fatima,fatima,FATIMA")
           }else{alert("Enter a name from the list")}

           //Task 6
           let arr=[5,1,2,3]
           let sum=0
           for(var i=0; i < arr.length; i++){
            sum =sum+arr[i]
           }
           alert("Numbers:\n5\n1\n2\n3\nSum="+sum)

           //Task 7
           let numbers=[6,8,2,5,5,12,3,7]
           alert(numbers)
           let min=numbers[0]
           let max=numbers[0]
           for(var i=0; i<numbers.length ; i++){
            if(numbers[i]<min){
                min=numbers[i]
            }
            if(numbers[i]>max){
                max=numbers[i]
            }
           }
           alert("Minimum value is: " + min + "\nMaximum value is: " + max)

           //Task 8
           let number=[1,2,3,4,5,6,7,8,9,10]
           let evenNumbers=[]
           let oddNumbers=[]
           for(var i=0 ; i<number.length ; i++){
            if(number[i]%2===0){
                evenNumbers.push(numbers[i]);
            }
            else{oddNumbers.push(number[i])}
           }
           alert("Even Numbers= "+evenNumbers)
           alert("Odd Numbers= "+oddNumbers)

           //Task 9
           let word = prompt("Enter a word to check if it is a palindrome:");

let reversed = "";
for (let i = word.length - 1; i >= 0; i--) {
  reversed += word[i];
}

if (word === reversed) {
  alert("Yes, it is a palindrome!");
} else {
  alert("No, it is not a palindrome.");
}
