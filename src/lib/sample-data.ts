import type { GalleryItem } from "@/types/database";

const NOW = "2026-01-01T00:00:00.000Z";

export const SAMPLE_GALLERY: GalleryItem[] = [
  { id: "sample-01", image_url: "/images/sample/01-cafe-sidewalk.jpg", caption: "Cafe sidewalk", sort_order: 1, published: true, created_at: NOW, updated_at: NOW },
  { id: "sample-02", image_url: "/images/sample/02-tulips-window.jpg", caption: "Tulips by the window", sort_order: 2, published: true, created_at: NOW, updated_at: NOW },
  { id: "sample-03", image_url: "/images/sample/03-sunset.jpg", caption: "Sunset", sort_order: 3, published: true, created_at: NOW, updated_at: NOW },
  { id: "sample-04", image_url: "/images/sample/04-flower.jpg", caption: "Flower", sort_order: 4, published: true, created_at: NOW, updated_at: NOW },
  { id: "sample-05", image_url: "/images/sample/05-flower-sun.jpg", caption: "Flower in the sun", sort_order: 5, published: true, created_at: NOW, updated_at: NOW },
  { id: "sample-06", image_url: "/images/sample/06-sea-sunset.jpg", caption: "Sea sunset", sort_order: 6, published: true, created_at: NOW, updated_at: NOW },
  { id: "sample-07", image_url: "/images/sample/07-fern-flowers.jpg", caption: "Fern and flowers", sort_order: 7, published: true, created_at: NOW, updated_at: NOW },
  { id: "sample-08", image_url: "/images/sample/08-street-scene.jpg", caption: "Street scene", sort_order: 8, published: true, created_at: NOW, updated_at: NOW },
  { id: "sample-09", image_url: "/images/sample/09-garden-path.jpg", caption: "Garden path", sort_order: 9, published: true, created_at: NOW, updated_at: NOW },
  { id: "sample-10", image_url: "/images/sample/10-old-journal.jpg", caption: "Old journal", sort_order: 10, published: true, created_at: NOW, updated_at: NOW },
  { id: "sample-11", image_url: "/images/sample/11-coffee-cup.jpg", caption: "Coffee cup", sort_order: 11, published: true, created_at: NOW, updated_at: NOW },
  { id: "sample-12", image_url: "/images/sample/12-window-light.jpg", caption: "Window light", sort_order: 12, published: true, created_at: NOW, updated_at: NOW },
];
