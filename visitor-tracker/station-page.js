document.addEventListener("DOMContentLoaded", () => {
  const state = localStorage.getItem('selectedState');
  document.getElementById('stateName').innerText = `Stations in ${state}`;

  fetch('stations.json')
    .then(res => res.json())
    .then(data => {
      const stations = data[state];
if (!stations || stations.length === 0) {
  document.getElementById('stationList').innerHTML = '<li>No stations found for selected state.</li>';
  return;
}

      const stationList = document.getElementById('stationList');
      const station1 = document.getElementById('station1');
      const station2 = document.getElementById('station2');

      stations.forEach(station => {
        // List view
        const li = document.createElement('li');
        li.textContent = station.name;
        stationList.appendChild(li);

        // Dropdowns
        const option1 = document.createElement('option');
        option1.value = JSON.stringify([station.lat, station.lng]);
        option1.textContent = station.name;
        station1.appendChild(option1);

        const option2 = option1.cloneNode(true);
        station2.appendChild(option2);
      });
    });
});

function calculateDistance() {
  const coords1 = JSON.parse(document.getElementById('station1').value);
  const coords2 = JSON.parse(document.getElementById('station2').value);

  const dist = getDistance(coords1[0], coords1[1], coords2[0], coords2[1]);
  document.getElementById('result').innerText = `Distance: ${dist.toFixed(2)} km`;
}

function getDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}
