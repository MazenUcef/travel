export const Images = {
  mainbg: require("@/assets/images/main/main-background.png"),
  splash1: require("@/assets/images/Auth/splash1.jpg"),
  splash2: require("@/assets/images/Auth/splash2.jpg"),
  splash3: require("@/assets/images/Auth/splash3.jpg"),
  logo: require("@/assets/images/Auth/SignInLogo.png"),
  headerBackground: require("@/assets/images/Auth/Header-BackGround.png"),
  TabsheaderBackground: require("@/assets/images/Home/background.png"),
  Avatar3d: require("@/assets/images/Home/3dAvatar.png"),
  ParaselingImage: require("@/assets/images/Home/Paraselling.png"),
  Snorkling: require("@/assets/images/Home/snorcling.png"),
  Parashuting: require("@/assets/images/Home/Parachuting.png"),
  CamelRide: require("@/assets/images/Home/CamelRide.png"),
  HorseTrip: require("@/assets/images/Home/HorseTrip.png"),
  Safari: require("@/assets/images/Home/Safari.png"),
  SeaGirl: require("@/assets/images/Home/SeaGirl.png"),
  ParashutingBoy: require("@/assets/images/Home/ParashutingBoy.png"),
  SeaView: require("@/assets/images/Excursions/seaView.png"),
  ThreePhotos: require("@/assets/images/Excursions/threePhotos.png"),
  ThreePhotoss: require("@/assets/images/Excursions/threePhotoss.png"),
  ThreePhotosss: require("@/assets/images/Excursions/threePhotosss.png"),
  Avatar: require("@/assets/images/Excursions/Avatar1.png"),
  Avatarr: require("@/assets/images/Excursions/Avatar2.png"),
  threeImages: require("@/assets/images/Excursions/ThreeImages.png"),
  AvatarBackground: require("@/assets/images/Home/AvatarBackground.png"),
  AvatarTobBackground: require("@/assets/images/Avatar/avatarTobBackground.png"),
  AvatarPhotoProcess: require("@/assets/images/Avatar/AvatarPhotoProcess.png"),
  LoadingAavatar: require("@/assets/images/Avatar/loadingAavatar.png"),
  ResultsImage: require("@/assets/images/Avatar/ResultsImage.png"),
  ReservationCover: require("@/assets/images/Excursions/ReservationCover.png"),
  reservationAnimation: require("@/assets/images/Excursions/reservationAnimation.png"),
  siwaImage: require("@/assets/images/Excursions/siwa.png"),
  HurghadaImage: require("@/assets/images/Excursions/Hurghada.png"),
  luxorImage: require("@/assets/images/Excursions/luxor.png"),
  hatshepsut: require("@/assets/images/Excursions/hatshepsut.png"),
  hotBallon: require("@/assets/images/Excursions/hotAirBallon.png"),
  egypt: require("@/assets/images/Excursions/Egypt.png"),
  baron: require("@/assets/images/Excursions/baron.png"),
  asrelnil: require("@/assets/images/Excursions/asrelnil.png"),
  tripsImage: require("@/assets/images/Trips/tripsImage.png"),
  profilePicture: require("@/assets/images/Profile/ProfilePlaceHolder.png"),
  privatetour: require("@/assets/images/Profile/privatetour.jpg"),
};
export const VibesImages = {
  Energized: require("@/assets/images/Home/Energized.png"),
  Curious: require("@/assets/images/Home/curious.png"),
  Relaxed: require("@/assets/images/Home/Relaxed.png"),
  Cozy: require("@/assets/images/Home/cozy.png"),
  Playfull: require("@/assets/images/Home/playfull.png"),
};

export const genderOptions = [
  { id: 1, name: "male", Code: "male" },
  { id: 2, name: "female", Code: "female" },
];

export const ExcursionsLocation = [
  {
    id: 1,
    name: "Siwa",
    image: require("@/assets/images/Excursions/siwa.png"),
  },
  {
    id: 2,
    name: "Hurghada",
    image: require("@/assets/images/Excursions/Hurghada.png"),
  },
  {
    id: 3,
    name: "Luxor",
    image: require("@/assets/images/Excursions/luxor.png"),
  },
  {
    id: 4,
    name: "Luxor",
    image: require("@/assets/images/Excursions/luxor.png"),
  },
  {
    id: 5,
    name: "Luxor",
    image: require("@/assets/images/Excursions/luxor.png"),
  },
  {
    id: 6,
    name: "Luxor",
    image: require("@/assets/images/Excursions/luxor.png"),
  },
];

export const recommendedAvatars = [
  {
    id: 1,
    title: "Parasailing By the Red Sea",
    price: "100$",
    rating: 4.1,
    reviews: 123,
    image: Images.ParaselingImage,
    avatar: Images.Avatar3d,
  },
  {
    id: 2,
    title: "Scuba Diving Adventure",
    price: "150$",
    rating: 4.5,
    reviews: 89,
    image: Images.ParaselingImage,
    avatar: Images.Avatar3d,
  },
  {
    id: 3,
    title: "Desert Safari Trip",
    price: "75$",
    rating: 4.3,
    reviews: 156,
    image: Images.ParaselingImage,
    avatar: Images.Avatar3d,
  },
];

export const topExcursions = [
  {
    id: 1,
    title: "Hot air balloon flight",
    price: "100$",
    rating: 4.1,
    reviews: 123,
    image: Images.Parashuting,
  },
  {
    id: 2,
    title: "Snorkeling and Diving",
    price: "150$",
    rating: 4.5,
    reviews: 89,
    image: Images.Snorkling,
  },
  {
    id: 3,
    title: "Hot air balloon flight",
    price: "75$",
    rating: 4.3,
    reviews: 156,
    image: Images.Parashuting,
  },
];
export const Excursions = [
  {
    id: 1,
    title: "Hot air balloon flight",
    price: "100$",
    rating: 4.1,
    reviews: 123,
    image: Images.hotBallon,
  },
  {
    id: 2,
    title: "Snorkeling and Diving",
    price: "150$",
    rating: 4.5,
    reviews: 89,
    image: Images.hatshepsut,
  },
  {
    id: 3,
    title: "Hot air balloon flight",
    price: "100$",
    rating: 4.1,
    reviews: 123,
    image: Images.hotBallon,
  },
  {
    id: 4,
    title: "Snorkeling and Diving",
    price: "150$",
    rating: 4.5,
    reviews: 89,
    image: Images.hatshepsut,
  },
];
export const NearestPlacesData = [
  {
    id: 1,
    title: "Time Travel Tour",
    price: "100$",
    rating: 4.1,
    image: Images.egypt,
    location: "Cairo, Giza",
  },
  {
    id: 2,
    title: "Cairo Palace Tour",
    price: "150$",
    rating: 4.5,
    image: Images.baron,
    location: "Cairo, Giza",
  },
  {
    id: 3,
    title: "Evening program",
    price: "100$",
    rating: 4.1,
    image: Images.asrelnil,
    location: "Cairo, Giza",
  },
];
export const Reviews = [
  {
    id: 1,
    image: Images.Avatar,
    name: "Peter Nabil",
    date: "28 january 2025",
    descriptionTitle: "Lorem Ipsum",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard ",
  },
  {
    id: 2,
    image: Images.Avatarr,
    name: "Carol Samaan",
    date: "28 january 2025",
    descriptionTitle: "Lorem Ipsum",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard ",
  },
  {
    id: 3,
    image: Images.Avatar,
    name: "Peter Nabil",
    date: "28 january 2025",
    descriptionTitle: "Lorem Ipsum",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard ",
  },
];

export const days = Array.from({ length: 31 }, (_, i) => ({
  value: (i + 1).toString(),
  label: (i + 1).toString(),
}));

export const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
].map((month) => ({
  value: month,
  label: month,
}));
export const years = Array.from({ length: 100 }, (_, i) =>
  (new Date().getFullYear() - i).toString()
).map((year) => ({
  value: year,
  label: year,
}));
