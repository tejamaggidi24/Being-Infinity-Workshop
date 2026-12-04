/* alert("whatsupp")*/
var users = [
    {
        "name" : "Jane Peter",
        "Gender" : "Female",
        "image" : "Jane.png"
    }
    ,
     {
        "name" : "John Doe",
        "Gender" : "Male",
        "image" : "John.png"
    }
]

var curId = 0 /* track for the current id . i.e not holding any object */

function toggleuser(){
    curId = (curId+1) % users.length; /** for 2 obj (0+1)%2 = 1 & (1+1)%2==0 */
    var userimg = document.getElementById("User-img")
    var userName = document.getElementById("User-name")
    var userGender = document.getElementById("User-gender")

    userimg.src = users[curId].image;
    userName.innerHTML = users[curId].name;
    userGender.innerHTML = users[curId].Gender;
}


function randomuser(){
    fetch("https://randomuser.me/api")
    .then(function(res){
        return res.json();
    })
    .then(function(data){
    var userimg = document.getElementById("User-img")
    var userName = document.getElementById("User-name")
    var userGender = document.getElementById("User-gender")

    userimg.src = data.results[0].picture.large;
    userName.innerHTML = data.results[0].name.first + " "+ data.results[0].name.last;
    userGender.innerHTML = data.results[0].Gender;

    })
    .catch(function(err){
        console.log(err);
    })
}

async function myRandomUser() {

    try{
        let res = await fetch("http://localhost:5000/api/users/Myrandomuser");
        let data = await res.json();
        uimg.src = data.image;
        uname.innerHTML= data.name;
        ugender.innerHTML=data.gender;
    }
    catch(err)
    {
        console.log(err);
    }    
}

