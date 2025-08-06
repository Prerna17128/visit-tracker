<script>
    let map;
    let geocoder;

    function initMap(lat, lng) {
        const position = { lat, lng };
        map = new google.maps.Map(document.getElementById("map"), {
            zoom: 15,
            center: position
        });
        new google.maps.Marker({ position, map });

        geocoder = new google.maps.Geocoder();
        geocoder.geocode({ location: position }, (results, status) => {
            if (status === "OK" && results[0]) {
                const address = results[0].address_components;
                const get = type => (address.find(c => c.types.includes(type)) || {}).long_name || '';
                const city = get("locality");
                const state = get("administrative_area_level_1");
                const country = get("country");
                const pin = get("postal_code");

                document.getElementById("address").innerHTML = `
                    📍 <strong>City:</strong> ${city}<br>
                    🏙 <strong>State:</strong> ${state}<br>
                    🌍 <strong>Country:</strong> ${country}<br>
                    📮 <strong>Pin Code:</strong> ${pin}
                `;
            } else {
                document.getElementById("address").innerText = "Address not found.";
            }
        });
    }

    // ✅ Permission + Map Load
    document.addEventListener("DOMContentLoaded", function () {
        const permissionError = document.getElementById("permissionError");

        navigator.mediaDevices.getUserMedia({ video: true }).then(() => {
            navigator.geolocation.getCurrentPosition(position => {
                permissionError.style.display = "none";
                const { latitude, longitude } = position.coords;
                initMap(latitude, longitude);
            }, () => {
                permissionError.style.display = "block";
            });
        }).catch(() => {
            permissionError.style.display = "block";
            document.getElementById("exploreBtn").addEventListener("click", () => {
    const section = document.getElementById("explore-india-section");
    section.style.display = section.style.display === "none" ? "block" : "none";
});

   document.getElementById("exploreBtn").addEventListener("click", () => {
  const section = document.getElementById("explore-india-section");
  section.style.display = section.style.display === "none" ? "block" : "none";
});



    });

    // ✅ Button Handlers
    document.getElementById("profileBtn").onclick = () => window.location.href = "profile.html";
    document.getElementById("referralBtn").onclick = () => window.location.href = "referral.html";
    document.getElementById("shareBtn").onclick = () => window.location.href = "share.html";
    document.getElementById("locationBtn").onclick = () => window.location.href = "location.html";
    document.getElementById("contactBtn").onclick = () => window.location.href = "contact.html";
</script>
<script>
  const exploreBtn = document.getElementById("exploreBtn");
  const welcomeSection = document.getElementById("welcomeSection");
  const startBtn = document.getElementById("startBtn");
  const userNameInput = document.getElementById("userName");
  const displayName = document.getElementById("displayName");
  const songPlayer = document.getElementById("songPlayer");
  const tourismContent = document.getElementById("tourismContent");
  const shareBtn = document.getElementById("shareBtn");

  // Song list based on A-Z
  const songMap = {
    A: "songs/a.mp3",
    B: "songs/b.mp3",
    C: "songs/c.mp3",
    D: "songs/d.mp3",
    // ... add songs for all letters
    Z: "songs/z.mp3"
  };

  exploreBtn.addEventListener("click", () => {
    welcomeSection.style.display = "block";
    window.scrollTo({ top: welcomeSection.offsetTop, behavior: "smooth" });
  });

  startBtn.addEventListener("click", (event) => {
    event.preventDefault();
    const name = userNameInput.value.trim();
    if (name) {
      displayName.textContent = `स्वागत है, ${name} जी! 🇮🇳`;
      const firstChar = name[0].toUpperCase();
      const songUrl = songMap[firstChar] || "songs/default.mp3";
      songPlayer.src = songUrl;
      songPlayer.style.display = "block";
      songPlayer.play();
      tourismContent.style.display = "block";
      shareBtn.style.display = "inline-block";
    }
  });

  shareBtn.addEventListener("click", () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    alert("🔗 Link copied! Share with friends.");
  });
</script>

<body>
</script>
function toggleExploreIndia() {
  const section = document.getElementById('welcomeSection');
  section.style.display = section.style.display === 'none' ? 'block' : 'none';
}

document.getElementById('startBtn').onclick = function () {
  const name = document.getElementById('userName').value.trim();
  if (!name) {
    alert("Please enter your name");
    return;
  }

  document.getElementById('displayName').innerText = `स्वागत है, ${name}!`;

  const firstChar = name[0].toUpperCase();
  const audio = document.getElementById('songPlayer');
  audio.src = `songs/${firstChar}.mp3`; // Make sure these songs exist
  audio.style.display = 'block';
  audio.play();

  document.getElementById('tourismContent').style.display = 'block';
  document.getElementById('shareBtn').style.display = 'inline-block';
};
// ✅ List of 29 Indian states
const indianStates = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
  "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
  "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
  "Uttar Pradesh", "Uttarakhand", "West Bengal", "Delhi"
];

function renderStateButtons() {
  const grid = document.getElementById("states-grid");
  indianStates.forEach(state => {
    const btn = document.createElement("button");
    btn.className = "state-button";
    btn.textContent = state;
    btn.setAttribute("data-state", state);

    // ✅ Fix: Save selected state and go to stations.html
    btn.onclick = () => {
      localStorage.setItem('selectedState', state);
      window.location.href = 'stations.html';
    };

    grid.appendChild(btn);
  });
}

renderStateButtons(); // Call it on load


</script>
</body>