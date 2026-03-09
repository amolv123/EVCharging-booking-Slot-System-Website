// function findStations() {
//     const location = document.getElementById("location").value;
//     const result = document.getElementById("result");

//     if (location === "") {
//         result.innerHTML = "<p>Please enter a city name.</p>";
//         return;
//     }

//     const stations = [
//         { name: "Green Charge Hub", slots: 3 },
//         { name: "FastVolt Station", slots: 1 },
//         { name: "EcoPlug Center", slots: 0 }
//     ];

//     result.innerHTML = "";

//     stations.forEach(station => {
//         let statusClass = "";
//         let statusText = "";

//         if (station.slots === 0) {
//             statusClass = "full";
//             statusText = "Full";
//         } else if (station.slots === 1) {
//             statusClass = "low";
//             statusText = "Low Availability";
//         } else {
//             statusClass = "available";
//             statusText = "Available";
//         }

//         result.innerHTML += `
//             <div class="station-card">
//                 <h3>${station.name}</h3>
//                 <p>Slots: ${station.slots}</p>
//                 <p class="${statusClass}">${statusText}</p>
//             </div>
//         `;
//     });
// }

// function initMap() {
//     const centerLocation = { lat: 28.6139, lng: 77.2090 };

//     const map = new google.maps.Map(document.getElementById("map"), {
//         zoom: 10,
//         center: centerLocation,
//     });

//     new google.maps.Marker({
//         position: centerLocation,
//         map: map,
//         title: "EV Charging Station"
//     });
// }



//     setInterval(showNextSlide, 4000);

//     let slides = document.querySelectorAll(".slide");
// let current = 0;

// function nextSlide() {
//     slides[current].classList.remove("active");
//     current = (current + 1) % slides.length;
//     slides[current].classList.add("active");
// }

// setInterval(nextSlide, 3000); // Change slide every 3 seconds