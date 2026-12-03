function btnPressed(){
    var carselected = document.getElementById("search").value;

    switch(carselected){
        case "all":
            window.location.href = "vehicles.html";
            break;
        
        case "bmw":
            window.location.href = "bmw.html";
            break;
        
        case "mercedes":
            window.location.href = "merc.html";
            break;
        
        case "porsche":
            window.location.href = "porsche.html";
            break;
    
        }
    }