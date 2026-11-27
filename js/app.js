// let customerList = [
//     {
//         name: "kamal kumar",
//         email: "kamal@example.com",
//         item: [

//         ]
//     },
//     {
//         name: "sita devi",
//         email: "sita@example.com"
//     }
// ]

// console.log(customerList);

// let customerList = [];
// function btnAddCustoemrOnAction() {
//     let name = document.getElementById("txtName").value
//     let address = document.getElementById("txtAddress").value
//     let phone = document.getElementById("txtPhone").value
//     let email = document.getElementById("txtEmail").value

//     console.log(name, address, phone, email);

//     let customer = {
//         name: name,
//         address: address,
//         phone: phone,
//         email: email
//     }
//     console.log(customer);
//     customerList.push(customer);
//     console.log(customerList);
//     btnLoadTableOnAction();

// }
// function btnLoadTableOnAction(){
//     let tblCustomer = document.getElementById("tblCustomer")

//     let body = "";

//     for(let i = 0; i < customerList.length; i++){

//         body += `
//         <tr>
//           <td>${customerList[i].name}</td>
//           <td>${customerList[i].address}</td>
//           <td>${customerList[i].phone}</td>
//           <td>${customerList[i].email}</td>  
//         </tr>
//         `

//     }


//     tblCustomer.innerHTML = body;
// }


// let studentList = [
//     {
//         name: "kamal kumar",
//         age: 20,
//     },
//     {
//         name: "sita devi",
//         age:22
//     },
//     {
//         name: "ram kumar",
//         age: 21
//     }
// ]

// console.log(studentList[2].name);



let y = Math.floor(Math.random() *10) +1;
console.log(y);


function btnSubmitGuessOnAction(){
    let userGuess =  document.getElementById("txtGuess").value

    if(userGuess == y){
        Swal.fire({
  title: "Congratulations!",
  width: 600,
  padding: "3em",
  color: "#716add",
  background: "#fff url('https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3cTVudG8xenVwZTJ3MW53dXd4MHF4ZjFueGhhcGZhaHh1cXFqajV2YiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/l3q2Z6S6n38zjPswo/giphy.gif')",
  backdrop: `
    rgba(0,0,123,0.4)
    url("/images/nyan-cat.gif")
    left top
    no-repeat
  `
});
    }else if(userGuess > y){
        guess++;
        alert("Your guess is too high! Try again.");
    }else{
        guess++;
        alert("Your guess is too low! Try again.");
    }

   
    
}


