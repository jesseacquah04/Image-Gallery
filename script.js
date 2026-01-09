function zoomImage(img) {
    // This function runs when the image is clicked

    // Show message to user
    alert("Image clicked!");

    // Print image link in the console
    console.log("You clicked this image:");
    console.log(img.src);

    // Change image size when clicked
    if (img.style.width === "400px") {
        img.style.width = "200px";
    } else {
        img.style.width = "400px";
    }
}