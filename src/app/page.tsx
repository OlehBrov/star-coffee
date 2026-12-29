import { Advantages } from "@/sections/advantages";
import { Events } from "@/sections/events";
import { Header } from "@/sections/header";
import { Hero } from "@/sections/hero";
import { Products } from "@/sections/products";
import { WeMake } from "@/sections/we-make";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Advantages />
        <WeMake />
        <Products />
        <Events />
      </main>
    </>
  );
}
