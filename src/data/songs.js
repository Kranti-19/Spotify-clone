import img1 from "../assets/song1.jpg";
import img2 from "../assets/song2.jpg";
import img3 from "../assets/song3.jpg";
import img4 from "../assets/song4.jpg";
import img5 from "../assets/song5.jpg";

const songs = [
  {
    id: 1,
    title: "Tum Ho Toh",
    desc: "Saiyaara",
    image: img1,
    audio: "/songs/song1.mp3",
    category: "romantic",
    position: "top"
  },
  {
    id: 2,
    title: "Ek Pyar Ka Nagma Hai",
    desc: "Sanam",
    image: img2,
    audio: "/songs/song2.mp3",
    category: "chill"
  },
  {
    id: 3,
    title: "Finding Her",
    desc: "Lo-fi Chill",
    image: img3,
    audio: "/songs/song5.mp3",
    category: "chill"   // ✅ FIXED
  },
  {
    id: 4,
    title: "Sahiba",
    desc: "Jasleen Royal",
    image: img4,
    audio: "/songs/song4.mp3",
    category: "lofi"
  },
  {
    id: 5,
    title: "Soulmate",
    desc: "Instrumental",
    image: img5,
    audio: "/songs/song5.mp3",
    category: "instrumental"
  }
];

export default songs;