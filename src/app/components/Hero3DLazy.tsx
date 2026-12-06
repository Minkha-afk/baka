"use client";

import dynamic from "next/dynamic";

const Hero3D = dynamic(() => import("./Hero3D"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 grid place-items-center">
      <span className="h-40 w-40 rounded-full bg-bg raise-lg" />
    </div>
  ),
});

export default function Hero3DLazy() {
  return <Hero3D />;
}
