'use client';
import dynamic from 'next/dynamic';

const Spotlight = dynamic(() => import("@/components/Spotlight"), { ssr: false });
const BlobDecoration = dynamic(() => import("@/components/BlobDecoration"), { ssr: false });

export default function BackgroundEffects() {
  return (
    <>
      <Spotlight />
      <BlobDecoration />
    </>
  );
}
