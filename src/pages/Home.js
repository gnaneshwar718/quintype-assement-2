import MainSection from "../components/MainSection.jsx";
import Advertisement from "../components/Advertisement.jsx";
import CommunitySnapshots from "../components/CommunitySnapshots.jsx";

import Advertisement0 from "../assets/images/AdvertisementImages/Advertisement0.jpg";
import Advertisement1 from "../assets/images/AdvertisementImages/Advertisement1.jpg";
import Advertisement2 from "../assets/images/AdvertisementImages/Advertisement2.jpg";

function Home() {
  return (
    <>
      <Advertisement image={Advertisement0} />

      <MainSection />

      <Advertisement image={Advertisement1} />

      <CommunitySnapshots />

      <Advertisement image={Advertisement2} />
    </>
  );
}

export default Home;
