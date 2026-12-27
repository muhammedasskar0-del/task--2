// const geocode = require("./geocode.js");
// const forcast = require("./forcast.js");



// const nameOFCountry = process.argv[2]; 
// console.log(nameOFCountry)


//  geocode = ( nameOfCountry , ( error , data ) => {
//     console.log("error is :" +error)
//     console.log("data  :" +data)
//     forcast = ( tallline , widthline , (error , data) =>{
//     console.log("error is :" +error);
//     console.log("data is :" +data);
//     })
// })



    const URL = "https://api.weatherapi.com/v1/current.json?key=fa1a76d63c60464285b30805262810&q=china";
    const request = require("request");
    request( {URL , json : true} , ( error , data ) =>{
        if(error){
            console.log("unable to connect to weather service ");
        }
        else if(data.error){
            console.log("unable to find location ");
        }
        else{
            console.log("data is :" +data);
        }
    })