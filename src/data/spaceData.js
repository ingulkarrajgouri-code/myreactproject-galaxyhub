
import saturnImage from "../../img/1.jpg";
import solarSystemImage from "../../img/2.jpg";
import galaxyImage from "../../img/3.jpg";
import nebulaImage from "../../img/4.jpg";
import blackHoleImage from "../../img/5.jpg";
import starFieldImage from "../../img/6.jpg";
import phenomenaImage from "../../img/7.jpg";
import cosmicCloudImage from "../../img/8.jpg";
import universeImage from "../../img/9.jpg";
import earthImage from "../../img/10.jpg";
import multiverseImage from "../../img/11.jpg";

export const spaceSections = [
  {
    id: "solar-system",
    title: "Solar System",
    subtitle: "Our cosmic neighborhood",
    description: "The Solar System consists of the Sun and all celestial objects held by its gravity, including planets, dwarf planets, moons, asteroids and comets.",
    image: solarSystemImage,
    topics: [
      {
        title: "The Sun",
        description: "The star at the center of our solar system. It provides light and heat to Earth."
      },
      {
        title: "Inner Planets",
        description: "Mercury, Venus, Earth and Mars are the four rocky planets closest to the Sun."
      },
      {
        title: "Outer Planets",
        description: "Jupiter, Saturn, Uranus and Neptune are the four giant planets."
      }
    ]
  },
  {
    id: "galaxies",
    title: "Galaxies",
    subtitle: "Cities of stars in the universe",
    description: "Galaxies are enormous systems of stars, gas, dust and dark matter held together by gravity.",
    image: galaxyImage,
    topics: [
      {
        title: "Milky Way",
        description: "Our home galaxy, containing the Solar System and billions of other stars."
      },
      {
        title: "Andromeda Galaxy",
        description: "A large spiral galaxy that is one of the Milky Way's nearest major galactic neighbors."
      },
      {
        title: "Spiral Galaxies",
        description: "Galaxies with winding arms extending from a central region."
      }
    ]
  },
  {
    id: "stars-nebulae",
    title: "Stars & Nebulae",
    subtitle: "The birth and life of stars",
    description: "Stars are massive glowing spheres of hot plasma, while nebulae are vast clouds of gas and dust found throughout space.",
    image: nebulaImage,
    topics: [
      {
        title: "Supernovae",
        description: "Powerful stellar explosions that can occur at the end of certain stars' lives."
      },
      {
        title: "Nebulae",
        description: "Clouds of gas and dust where stars can form or stellar material remains."
      },
      {
        title: "Neutron Stars",
        description: "Extremely dense remnants left behind by certain stellar explosions."
      }
    ]
  },
  {
    id: "black-holes",
    title: "Black Holes",
    subtitle: "Exploring extreme gravity",
    description: "Black holes are regions of spacetime where gravity is so strong that nothing, not even light, can escape from within the event horizon.",
    image: blackHoleImage,
    topics: [
      {
        title: "Supermassive Black Holes",
        description: "Enormous black holes found at the centers of many galaxies."
      },
      {
        title: "Accretion Disk",
        description: "Hot material that spirals around a black hole before falling inward."
      },
      {
        title: "Gravitational Waves",
        description: "Ripples in spacetime that can be produced by merging black holes."
      }
    ]
  },
  {
    id: "universe",
    title: "Universe & Cosmology",
    subtitle: "Understanding the cosmos",
    description: "Cosmology is the scientific study of the universe, including its origin, structure, evolution and possible future.",
    image: universeImage,
    topics: [
      {
        title: "Big Bang",
        description: "The leading scientific model describing the early hot, dense state and expansion of the universe."
      },
      {
        title: "Dark Matter",
        description: "An invisible form of matter inferred from its gravitational effects."
      },
      {
        title: "Dark Energy",
        description: "The name given to whatever is driving the accelerated expansion of the universe."
      }
    ]
  },
  {
    id: "phenomena",
    title: "Space Phenomena",
    subtitle: "Amazing events in the cosmos",
    description: "Space phenomena are natural astronomical events and processes that reveal the behavior of celestial objects.",
    image: phenomenaImage,
    topics: [
      {
        title: "Solar Eclipse",
        description: "Occurs when the Moon passes between Earth and the Sun."
      },
      {
        title: "Lunar Eclipse",
        description: "Occurs when Earth comes between the Sun and the Moon."
      },
      {
        title: "Meteor Showers",
        description: "Events where many meteors appear to radiate from one area of the sky."
      }
    ]
  }
];

export const galleryImages = [
  {title: "Saturn", category: "Planet", image: saturnImage},
  {title: "The Milky Way", category: "Galaxy", image: galaxyImage},
  {title: "Cosmic Nebula", category: "Nebula", image: nebulaImage},
  {title: "Deep Space", category: "Universe", image: blackHoleImage},
  {title: "Starry Night", category: "Stars", image: starFieldImage},
  {title: "Cosmic Clouds", category: "Nebula", image: cosmicCloudImage},
  {title: "The Universe", category: "Galaxy", image: universeImage},
  {title: "The Earth", category: "earth", image: earthImage},
  {title: "The Multiverse", category: "multiverse", image: multiverseImage}
];
