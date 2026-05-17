import istanbulImg from "../assets/images/istanbul.webp"
import kapadokyaImg from "../assets/images/kapadokya.jpg"
import antalyaImg from "../assets/images/antalya.jpg"

export const memories = [
    {
        id: 1,
        city: "İstanbul",
        title: "Galata Gezisi",
        description:
            "Galata sokaklarında unutulmaz bir akşam yürüyüşü yaptım.",
        date: "12 Mayıs 2026",
        image: istanbulImg,
        images: [istanbulImg],
        favorite: true,
        visited: true,
    },

    {
        id: 2,
        city: "Kapadokya",
        title: "Balon Turu",
        description:
            "Gün doğumunda balonları izlemek inanılmazdı.",
        date: "20 Nisan 2026",
        image: kapadokyaImg,
        images: [kapadokyaImg],
        favorite: true,
        visited: true,
    },

    {
        id: 3,
        city: "Antalya",
        title: "Sahil Günlüğü",
        description:
            "Deniz ve gün batımı mükemmeldi.",
        date: "3 Haziran 2026",
        image: antalyaImg,
        images: [antalyaImg],
        favorite: false,
        visited: true,
    },
]