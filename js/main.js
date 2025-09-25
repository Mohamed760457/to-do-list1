// document.querySelector("#form-validd").addEventListener("submit" , function(event){

// var works =  document.querySelector("#works").value;
// var result = document.querySelector("#result");

// var myLi = document.createElement("li");
// myLi.innerHTML = works;
// result.append (myLi);
// event.preventDefault();


// });

document.querySelector("#form").addEventListener("submit", function(event) {
    var works = document.querySelector("#works").value;
    var result = document.querySelector("#result");

    if(works == ""){
        alert('Enter value')
        event.preventDefault();
    }
    else{
        var myLi = document.createElement("li");
        myLi.innerHTML = works;
        result.append(myLi);
        document.querySelector("#works").value ='';
        event.preventDefault();
    }

});


