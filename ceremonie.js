function promotion(année){
    var Image;
    if(année==2023){
        Image = "promotion 2023.jpg"
    }
    else if (année == 2022){
        Image = "promotion 2022.jpg"
    }
    else if (année == 2021){
        Image = "promotion 2021.jpg"
    }
    document.getElementById("monImage").src = Image;
}