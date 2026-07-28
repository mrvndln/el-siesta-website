import Hero from "@/components/sections/Hero";
import Welcome from "@/components/sections/Welcome";
import FeaturedRooms from "@/components/sections/FeaturedRooms";
import Amenities from "@/components/sections/Amenities";
import GalleryPreview from "@/components/sections/GalleryPreview";
import ExploreBayambang from "@/components/sections/ExploreBayambang";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Welcome />
      <FeaturedRooms />
      <Amenities />
      <ExploreBayambang />
      <GalleryPreview />
    </>
  );
}
