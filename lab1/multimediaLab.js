// Array of video view counts
let videoViews = [50, 120, 850, 2000, 450];

// Get the UL element to display results
let videoList = document.getElementById("videoList");

// Loop through each video
for (let i = 0; i < videoViews.length; i++) {
    // Get the current view count
    let views = videoViews[i];

    // Initialize popularity status
    let status = "";

    // Determine popularity based on views
    if (views < 100) {
        status = "Not popular";
    } else if (views <= 1000) {
        status = "Getting popular";
    } else {
        status = "Hit video!";
    }

    // Add a fire emoji if views are more than 500
    if (views > 500) {
        status += " 🔥";
    }

    // Display result in the UL
    let li = document.createElement("li");
    li.innerHTML = "Video " + (i + 1) + ": " + views + " views - " + status;
    videoList.appendChild(li);
}
