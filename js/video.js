var video = document.querySelector("#player1");

window.addEventListener("load", function() {
	console.log("Good job opening the window")
	video.autoplay = false;
	video.loop = false;

});

document.querySelector("#play").addEventListener("click", function() {
	console.log("Play Video");
	video.play()
	// update volumn info
	document.querySelector("#volume").textContent = (video.volume * 100) + "%";

});

document.querySelector("#pause").addEventListener("click", function() {
	console.log("Pause Video");
	video.pause()
});

document.querySelector("#slower").addEventListener("click", function() {
	video.playbackRate *= 0.9;
	console.log("Playback speed:", video.playbackRate);
});

document.querySelector("#faster").addEventListener("click", function() {
	video.playbackRate /= 0.9;
	console.log("Playback speed:", video.playbackRate);
});

document.querySelector("#skip").addEventListener("click", function() {
	if (video.currentTime + 10 > video.duration) {
		video.currentTime = 0;
	} else {
		video.currentTime += 10;
	}
	console.log("Current video position:", video.currentTime);
});

document.querySelector("#mute").addEventListener("click", function() {
	// if the current video is muted, on click, set it as unmute
	if (video.muted) {
		video.muted = false;
		this.textContent = "Mute";
		console.log("Video Unmuted");
	} else {
		// if the video is not muted, set video as muted
		video.muted = true;
		this.textContent = "Unmute";
		console.log("Video Muted");
	}
});

document.querySelector("#slider").addEventListener("input", function() {
	var vol = document.querySelector("#volume");
	var sliderValue = this.value;
	// converting the slider value from (0-100) to video.volumn (0-1)
	video.volume = sliderValue / 100;
	var currentVolume = video.volume * 100;
	vol.textContent = currentVolume + "%";
});

document.querySelector("#vintage").addEventListener("click", function() {
	video.classList.add("oldSchool");
});

document.querySelector("#orig").addEventListener("click", function() {
	video.classList.remove("oldSchool");
});
