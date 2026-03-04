/**
 * Mixtapes - 70s Boombox Player
 * Early 70s Brazilian vibe. Add your YouTube video IDs or audio URLs in the tracks array.
 */

(function () {
  const tracks = [
    { title: "Aquele Abraço - Gilberto Gil", youtubeId: "HB8vbB5ILUU" },
    { title: "Tropicália - Caetano Veloso", youtubeId: "" },
    { title: "Panis et Circensis - Os Mutantes", youtubeId: "" },
    { title: "Cultura - Jorge Ben", youtubeId: "" },
    { title: "Bat Macumba - Gilberto Gil", youtubeId: "" },
  ];

  const listEl = document.getElementById("mixtapes-record-list");
  const placeholderEl = document.getElementById("mixtapes-placeholder");
  const nowPlayingEl = document.getElementById("mixtapes-now-playing");
  const iframeEl = document.getElementById("mixtapes-youtube-embed");
  const audioEl = document.getElementById("mixtapes-audio");
  const playBtn = document.getElementById("mixtapes-play");
  const pauseBtn = document.getElementById("mixtapes-pause");

  let currentTrackIndex = -1;
  let isPlaying = false;
  let ytPlayer = null;

  if (!listEl) return;

  function showPlaceholder() {
    placeholderEl.style.display = "block";
    if (nowPlayingEl) nowPlayingEl.style.display = "none";
    iframeEl.style.display = "none";
    iframeEl.src = "about:blank";
    audioEl.style.display = "none";
    audioEl.src = "";
    playBtn.disabled = true;
    pauseBtn.disabled = true;
    if (ytPlayer) {
      try { ytPlayer.destroy(); } catch (e) {}
      ytPlayer = null;
    }
  }

  window.onYouTubeIframeAPIReady = function () {};

  function loadTrack(index) {
    currentTrackIndex = index;
    const track = tracks[index];
    if (!track) return;

    if (track.youtubeId && track.youtubeId.trim() !== "") {
      placeholderEl.style.display = "none";
      if (nowPlayingEl) {
        nowPlayingEl.textContent = "Now playing: " + track.title;
        nowPlayingEl.style.display = "block";
      }
      audioEl.style.display = "none";
      audioEl.src = "";
      iframeEl.style.display = "block";
      iframeEl.src = "https://www.youtube.com/embed/" + track.youtubeId + "?enablejsapi=1";
      if (ytPlayer) {
        try { ytPlayer.destroy(); } catch (e) {}
        ytPlayer = null;
      }
      iframeEl.onload = function () {
        if (typeof YT !== "undefined" && YT.Player) {
          try {
            ytPlayer = new YT.Player(iframeEl, {
              events: { onReady: function () {} }
            });
          } catch (e) {}
        }
        playBtn.disabled = false;
        pauseBtn.disabled = false;
      };
      return;
    }

    if (track.audioUrl && track.audioUrl.trim() !== "") {
      placeholderEl.style.display = "none";
      if (nowPlayingEl) nowPlayingEl.style.display = "none";
      iframeEl.style.display = "none";
      iframeEl.src = "about:blank";
      if (ytPlayer) {
        try { ytPlayer.destroy(); } catch (e) {}
        ytPlayer = null;
      }
      audioEl.style.display = "block";
      audioEl.src = track.audioUrl;
      playBtn.disabled = false;
      pauseBtn.disabled = false;
      return;
    }

    showPlaceholder();
    playBtn.disabled = true;
    pauseBtn.disabled = true;
  }

  function updateListSelection() {
    listEl.querySelectorAll(".record-list-item").forEach((el, i) => {
      el.classList.toggle("selected", i === currentTrackIndex);
    });
  }

  tracks.forEach((track, index) => {
    const item = document.createElement("div");
    item.className = "record-list-item";
    item.textContent = track.title;
    item.dataset.index = String(index);
    item.addEventListener("click", function () {
      loadTrack(index);
      updateListSelection();
    });
    listEl.appendChild(item);
  });

  playBtn.addEventListener("click", function () {
    if (currentTrackIndex < 0) return;
    const track = tracks[currentTrackIndex];
    if (track.youtubeId && ytPlayer) {
      try { ytPlayer.playVideo(); } catch (e) {}
    } else if (track.audioUrl && audioEl.src) {
      audioEl.play();
    }
    isPlaying = true;
  });

  pauseBtn.addEventListener("click", function () {
    if (currentTrackIndex < 0) return;
    const track = tracks[currentTrackIndex];
    if (track.youtubeId && ytPlayer) {
      try { ytPlayer.pauseVideo(); } catch (e) {}
    } else if (track.audioUrl) {
      audioEl.pause();
    }
    isPlaying = false;
  });

  showPlaceholder();
})();
