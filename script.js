

function toggleMenu() {
    document.getElementById('menu').classList.toggle('show')
}

function toggleUser() {
    document.getElementById('user').classList.toggle('show')
}

let count = 1;
document.getElementById("radio1").checked = true;

setInterval( function () {
    nextImage();
}, 2000)

function nextImage() {
    count++;
    if (count>5){
        count = 1;
    }

    document.getElementById("radio"+ count).checked = true;

}

let countt = 1;
document.getElementById("radios1").checked = true;

setInterval( function () {
    nextImage();
}, 2000)

function nextImage() {
    countt++;
    if (countt > 4){
        countt = 1;
    }

    document.getElementById("radios"+ countt).checked = true;

}   

