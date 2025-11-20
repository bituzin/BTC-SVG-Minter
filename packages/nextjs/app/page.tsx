"use client";

import Image from "next/image";

const Home = () => {
  return (
    <div className="flex flex-col items-center pt-10">
      <h1 className="text-4xl font-bold mb-6 text-center">Welcome to BTC minter</h1>
      <div className="flex flex-row gap-8 justify-center mb-10">
        <div className="flex flex-col items-center">
          <Image
            src="/btc1.svg"
            width={120}
            height={120}
            alt="BTC variant 1"
            className="rounded-xl border-2 border-primary"
          />
          <span className="mt-2 font-semibold">BTC Classic</span>
        </div>
        <div className="flex flex-col items-center">
          <Image
            src="/btc2.svg"
            width={120}
            height={120}
            alt="BTC variant 2"
            className="rounded-xl border-2 border-primary"
          />
          <span className="mt-2 font-semibold">BTC Gold</span>
        </div>
        <div className="flex flex-col items-center">
          <Image
            src="/btc3.svg"
            width={120}
            height={120}
            alt="BTC variant 3"
            className="rounded-xl border-2 border-primary"
          />
          <span className="mt-2 font-semibold">BTC Neon</span>
        </div>
      </div>
    </div>
  );
};

export default Home;
