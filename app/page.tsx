// app/page.tsx
import Hero from "../components/Hero";
import PrebuiltBaskets from "../components/PrebuiltBaskets";
import Reviews from "../components/Reviews";

export default function HomePage() {
  return (
    <>
      <Hero />
      <PrebuiltBaskets />
      <Reviews />
    </>
  );
}
