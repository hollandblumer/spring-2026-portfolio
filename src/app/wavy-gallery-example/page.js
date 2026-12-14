export const metadata = {
  title: "Wavy Video Gallery Example",
};

export default function WavyGalleryExample() {
  return (
    <main className="fixed inset-0 overflow-hidden bg-[#050505]">
      <iframe
        src="/wavy-video-gallery.html?v=exact-unsplash-23"
        title="Wavy Video Gallery Example"
        className="h-full w-full border-0"
        allow="autoplay; fullscreen"
      />
    </main>
  );
}
