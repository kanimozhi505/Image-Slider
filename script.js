const images = [
    "https://picsum.photos/id/1015/500/300",
    "https://picsum.photos/id/1016/500/300",
    "https://picsum.photos/id/1018/500/300",
    "https://picsum.photos/id/1019/500/300"
];

let currentImage = 0;

function nextImage(){

    currentImage++;

    if(currentImage >= images.length){
        currentImage = 0;
    }

    document.getElementById("slider").src = images[currentImage];
}

function previousImage(){

    currentImage--;

    if(currentImage < 0){
        currentImage = images.length - 1;
    }

    document.getElementById("slider").src = images[currentImage];
}