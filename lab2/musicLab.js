// Array of music tracks: each track is [streams, likes]
let tracks = [
    [300, 10],   // Track 1
    [800, 60],   // Track 2
    [2500, 500], // Track 3
    [1500, 100], // Track 4
    [400, 50]    // Track 5
];

// Get the UL element
let trackList = document.getElementById("trackList");

// Loop through each track
for (let i = 0; i < tracks.length; i++) {
    let streams = tracks[i][0];
    let likes = tracks[i][1];

    // Calculate like percentage
    let likePercentage = (likes / streams) * 100;

    // Determine engagement
    let engagement = "";

    if (streams < 500 || likePercentage < 5) {
        engagement = "Low Engagement";
    } else if ((streams <= 2000 && streams >= 500) || (likePercentage <= 15 && likePercentage >= 5)) {
        engagement = "Moderate Engagement";
    } else if (streams > 2000 && likePercentage > 15) {
        engagement = "High Engagement";
    }

    // Display the result
    let li = document.createElement("li");
    li.innerHTML = "Track " + (i + 1) + ": " + streams + " streams, " + likes + " likes → " + engagement + " (" + likePercentage.toFixed(1) + "% likes)";
    trackList.appendChild(li);
}
