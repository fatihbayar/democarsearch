import { metadata } from "@/app/layout";

describe("RootLayout Metadata", () => {
  it("should have correct title in metadata.title", () => {
    expect(metadata.title).toBe("Suzuki - Fatih");
  });

  it("should have correct title in metadata.openGraph.title", () => {
    expect(metadata.openGraph.title).toBe("Suzuki - Fatih");
  });

  it("should have correct title in metadata.twitter.title", () => {
    expect(metadata.twitter.title).toBe("Suzuki - Fatih");
  });

  it("should have consistent description across all metadata fields", () => {
    const expectedDescription =
      "Suzuki is your trusted destination for finding the perfect car. Browse through our extensive collection of new and used cars.";

    expect(metadata.description).toBe(expectedDescription);
    expect(metadata.openGraph.description).toBe(expectedDescription);
    expect(metadata.twitter.description).toBe(expectedDescription);
  });

  it("should have correct openGraph configuration", () => {
    expect(metadata.openGraph).toEqual({
      title: "Suzuki - Fatih",
      description:
        "Suzuki is your trusted destination for finding the perfect car. Browse through our extensive collection of new and used cars.",
      type: "website",
      locale: "en_IN",
      siteName: "Suzuki",
    });
  });

  it("should have correct twitter configuration", () => {
    expect(metadata.twitter).toEqual({
      card: "summary_large_image",
      title: "Suzuki - Fatih",
      description:
        "Suzuki is your trusted destination for finding the perfect car. Browse through our extensive collection of new and used cars.",
    });
  });
});
