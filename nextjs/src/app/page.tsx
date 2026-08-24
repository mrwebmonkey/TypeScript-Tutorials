import Card from "@/components/Card";
import Image from "next/image";


export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <article>
        <h1>Home Page</h1>
        <Card
          name="Head Phone"
          price="5000"
          discription="Headphones are hardware devices worn on or around the head."
          isSpecial={true}
        />
      </article>
    </div>
  );
}
