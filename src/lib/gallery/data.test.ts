import { describe, expect, it } from "vitest";
import { galleryYears, type GalleryPhoto } from "./data";

function photo(year: number): GalleryPhoto {
  return {
    id: `id-${year}-${Math.random()}`,
    year,
    sortOrder: 0,
    blurDataUrl: null,
    thumb: { width: 100, height: 100 },
    medium: { width: 100, height: 100 },
    large: { width: 100, height: 100 },
    // Die Standardwerte aus der Migration (20260815110000_focal_point.sql):
    // Mitte, kein Zoom. Diese drei Felder fehlten hier seit b5e6744, was erst
    // Next 16 beim Build auffiel — Next 15 hat Testdateien nicht mitgeprüft.
    focalX: 50,
    focalY: 50,
    zoom: 1,
  };
}

describe("galleryYears", () => {
  it("returns distinct years, newest first", () => {
    const photos = [photo(2024), photo(2026), photo(2025), photo(2026)];
    expect(galleryYears(photos)).toEqual([2026, 2025, 2024]);
  });

  it("returns an empty array for no photos", () => {
    expect(galleryYears([])).toEqual([]);
  });
});
