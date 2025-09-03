document.addEventListener('DOMContentLoaded', () => {
    const planets = {
        mercury: {
            name: "Mercury",
            description: "Mercury is the smallest planet in our solar system and nearest to the Sun. It is only slightly larger than Earth's Moon."
        },
        venus: {
            name: "Venus",
            description: "Venus is the second planet from the Sun. It is named after the Roman goddess of love and beauty. As the brightest natural object in Earth's night sky after the Moon, Venus can cast shadows and can be, on rare occasion, visible to the naked eye in broad daylight."
        },
        earth: {
            name: "Earth",
            description: "Our home planet, Earth is the third planet from the Sun and the only astronomical object known to harbor life. About 29.2% of Earth's surface is land consisting of continents and islands."
        },
        mars: {
            name: "Mars",
            description: "Mars is the fourth planet from the Sun and the second-smallest planet in the Solar System, being only larger than Mercury. In English, Mars carries the name of the Roman god of war and is often referred to as the 'Red Planet'."
        },
        jupiter: {
            name: "Jupiter",
            description: "Jupiter is the fifth planet from the Sun and the largest in the Solar System. It is a gas giant with a mass more than two and a half times that of all the other planets in the Solar System combined, but slightly less than one-thousandth the mass of the Sun."
        },
        saturn: {
            name: "Saturn",
            description: "Saturn is the sixth planet from the Sun and the second-largest in the Solar System, after Jupiter. It is a gas giant with an average radius of about nine and a half times that of Earth. It only has one-eighth the average density of Earth; however, with its larger volume, Saturn is over 95 times more massive."
        },
        uranus: {
            name: "Uranus",
            description: "Uranus is the seventh planet from the Sun. It has the third-largest planetary radius and fourth-largest planetary mass in the Solar System. Uranus is similar in composition to Neptune, and both have bulk chemical compositions which differ from that of the larger gas giants Jupiter and Saturn."
        },
        neptune: {
            name: "Neptune",
            description: "Neptune is the eighth and farthest-known Solar planet from the Sun. In the Solar System, it is the fourth-largest planet by diameter, the third-most-massive planet, and the densest giant planet. It is 17 times the mass of Earth, and slightly more massive than its near-twin Uranus."
        }
    };

    const infoBox = document.getElementById('info-box');
    const infoTitle = document.getElementById('info-title');
    const infoDescription = document.getElementById('info-description');
    const closeInfo = document.getElementById('close-info');

    document.querySelectorAll('.planet').forEach(planetElement => {
        planetElement.addEventListener('click', () => {
            const planetId = planetElement.id;
            const planetData = planets[planetId];
            infoTitle.textContent = planetData.name;
            infoDescription.textContent = planetData.description;
            infoBox.classList.remove('hidden');
        });
    });

    closeInfo.addEventListener('click', () => {
        infoBox.classList.add('hidden');
    });
});
