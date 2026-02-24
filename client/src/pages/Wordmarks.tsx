import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

/**
 * LITL Wordmark Showcase Page
 * 
 * Displays all wordmark variations for Nicholas to review and select
 * BMW-inspired aesthetic with clean, geometric sans-serif design
 */

export default function Wordmarks() {
  const [, setLocation] = useLocation();

  const wordmarks = [
    {
      id: "bmw-final",
      title: "BMW-Inspired (Recommended)",
      description: "Clean, geometric sans-serif with small 'i' on first 'L'. Engineered precision aesthetic.",
      image: "https://private-us-east-1.manuscdn.com/sessionFile/UrW92sNoMeaHj2rDNYLnZz/sandbox/Do9b8of8VbOASG2ViVHXsA-img-1_1771379328000_na1fn_bGl0bC13b3JkbWFyay1ibXctZmluYWw.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvVXJXOTJzTm9NZWFIajJyRE5ZTG5aei9zYW5kYm94L0RvOWI4b2Y4VmJPQVNHMlZpVkhYc0EtaW1nLTFfMTc3MTM3OTMyODAwMF9uYTFmbl9iR2wwYkMxM2IzSmtiV0Z5YXkxaWJYY3RabWx1WVd3LnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=tE-U1LFFOZrXbSKWH2XT22y02bQs3qV~yuj06hSiaQyPv0p5XsLMfb6RkJ0QZ7tOGsvBHYf5xXe1A9VWeoqhC7MZp3LtTnUF8u5s7ARZ4UZw4KZLtl-e~sfM9kNQJeyZ~GLf3Cke9stEJTVAkHz2lVJ24ojFZzL3LkVMvdVHhSvsKk7S3coBVadYnUDw5qstnLRoSbOLLWVuMjYZRiZQ-Ag9p9JjwIXqM-YrzqcodMBnhNMY7bVy3dtWJ27weJR-jmknYx2Sp37e~N1LJCmeou-7rsjSRp0WETHeIFuIdF-yIokihmNE38SDeyiggf4lTekIFnFl-xJOwrJr2klIKQ__",
      recommended: true,
    },
    {
      id: "elegant",
      title: "Elegant Serif",
      description: "Garamond-style serif. Timeless, luxury, refined aesthetic.",
      image: "https://private-us-east-1.manuscdn.com/sessionFile/UrW92sNoMeaHj2rDNYLnZz/sandbox/SaB69E6ZIYzX2C4PbG56TF-img-2_1771378526000_na1fn_bGl0bC13b3JkbWFyay12YXJpYXRpb24tZWxlZ2FudA.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvVXJXOTJzTm9NZWFIajJyRE5ZTG5aei9zYW5kYm94L1NhQjY5RTZaSVl6WDJDNFBiRzU2VEYtaW1nLTJfMTc3MTM3ODUyNjAwMF9uYTFmbl9iR2wwYkMxM2IzSmtiV0Z5YXkxMllYSnBZWFJwYjI0dFpXeGxaMkZ1ZEEucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=rYZ0vxc3Ck9dCUqn1ZKW008ehWRf~vQwd9j1QuU4mpyeCzBjB~VmouBUCHWHWhnCbtwrTD74oaYjCijY~xOm83-QI3NshnL755T7fDlTTA8ycgf56RL6PmeYdy52whF33qTQuBHjovASc1UJHEnXLEH3bgGDISMmG0WG2pY1sFGWqhHWYcl1yZIQ7MnbUH0Wx3bxvWJ-nTzFzH2aF9ZlBjcSBlDGBsg8XfQRoh9I-hCpuDVav4VLTGW3nUqSTHIQGghztWgFNkNYG83R-Tu89zDb-Sg5Yokya2tivp2Kut2QUwCUGgp4gHHwCTd-SZpe22R75COC~Mv66am-1Qe7yA__",
    },
    {
      id: "modern",
      title: "Modern Geometric",
      description: "Montserrat-style sans-serif. Contemporary, clean, geometric precision.",
      image: "https://private-us-east-1.manuscdn.com/sessionFile/UrW92sNoMeaHj2rDNYLnZz/sandbox/SaB69E6ZIYzX2C4PbG56TF-img-3_1771378518000_na1fn_bGl0bC13b3JkbWFyay12YXJpYXRpb24tbW9kZXJu.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvVXJXOTJzTm9NZWFIajJyRE5ZTG5aei9zYW5kYm94L1NhQjY5RTZaSVl6WDJDNFBiRzU2VEYtaW1nLTNfMTc3MTM3ODUxODAwMF9uYTFmbl9iR2wwYkMxM2IzSmtiV0Z5YXkxMllYSnBZWFJwYjI0dGJXOWtaWEp1LnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=hV9pQZ9o-AH4oh1VAbk7uq3-okW9ZiB3QYlI2cSjl9NglVuyw7Vc4q-mPoyjH46DFj36Le2ktgW3xlVjUW~EV6sbBL1vJj2wYjjzPU8-k6yvoAfIlWNThTgd7-S5M49DRWHvjrRc86eYOsXEZzVOCQ8aOm5NLy6x315Qj8rlEntBD6x6LfybkQBNJhN2VbVuzPK2ahAs4salmeUYV7hwDClNDLIGa~SYA-1wqZcKCsjC3dyPJmSwKdos5H7IhOOJF7jkTAHWLFm52sFuHBKbKV8f~lJM6NkKC7ZRmRDbmtbpIL6PZbNHQ8oZocKoyBsNnUYAohX4TGsnF2Tdoc~UPw__",
    },
    {
      id: "classic",
      title: "Classic Serif",
      description: "Bodoni-style serif. High-end, dramatic, elegant jewelry brand.",
      image: "https://private-us-east-1.manuscdn.com/sessionFile/UrW92sNoMeaHj2rDNYLnZz/sandbox/SaB69E6ZIYzX2C4PbG56TF-img-4_1771378524000_na1fn_bGl0bC13b3JkbWFyay12YXJpYXRpb24tY2xhc3NpYw.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvVXJXOTJzTm9NZWFIajJyRE5ZTG5aei9zYW5kYm94L1NhQjY5RTZaSVl6WDJDNFBiRzU2VEYtaW1nLTRfMTc3MTM3ODUyNDAwMF9uYTFmbl9iR2wwYkMxM2IzSmtiV0Z5YXkxMllYSnBZWFJwYjI0dFkyeGhjM05wWXcucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=O4RFj3mXihqcvAPT9ekfuHt8of51rxe1p~Y7IuP7NlffItJXDiItCVl8MhWO6lhkvTR9h7bYR1ODa7jflFv~G1DfpvkiBEumIwF5xCLF47i9hilWAU5mbXqAAtKiDDz7TkIHPPiuDTUBFzNtDvUMOWpfowydnpGIRtzrqQi4a9epbbTW~LvyvhO--fZTUJX8vrH0nJCBue1U2FcGQdhW~woPJdBHo2xSCLWMCcsJODCCHYRkS~WxXOAgSdBZmzQDSr6GuOzfOcCGtO2Z~uvyATHVYgp2ECwiPfFqge97xdVYh3RCUVFlcju4T2RCMtRXET3rR0XmNPZ81cenggo0eA__",
    },
    {
      id: "contemporary",
      title: "Contemporary Sans",
      description: "Poppins-style sans-serif. Modern, approachable, sophisticated.",
      image: "https://private-us-east-1.manuscdn.com/sessionFile/UrW92sNoMeaHj2rDNYLnZz/sandbox/SaB69E6ZIYzX2C4PbG56TF-img-5_1771378531000_na1fn_bGl0bC13b3JkbWFyay12YXJpYXRpb24tY29udGVtcG9yYXJ5.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvVXJXOTJzTm9NZWFIajJyRE5ZTG5aei9zYW5kYm94L1NhQjY5RTZaSVl6WDJDNFBiRzU2VEYtaW1nLTVfMTc3MTM3ODUzMTAwMF9uYTFmbl9iR2wwYkMxM2IzSmtiV0Z5YXkxMllYSnBZWFJwYjI0dFkyOXVkR1Z0Y0c5eVlYSjUucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=QM2qtoQYlFQx5Uf7xHUpgiC8639g9Qf8GsA1Wo7cc~MiaARIVfkWJeySeKs-Puaa~nsqOoV83k6k~p0jwMtY5j9hYxqh2PIloq74C7C95FLLE0N0pm5wRBQgPuQ0WtcUIIZ~NFEamS6nOYGSqTVTKyHJ9mkBOcSqPJ3RtoFL9cyM9R6DM~XX7eLvcFAEv8YI8t90-uhvErwiTXpHUlzGyo~gfBKETi4MYY3RLhsyh6zQCvp-iQmKsMuBcJEPyvHdI6Ifk6a7CxA4RvfU0caQ5VY6wM3OSOlK7jXaaTuwil8QazpxAJMK9inPPfKS5NaTFvZyGE9DF-3yPTctujqfcQ__",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col border-4 border-black">
      {/* Header */}
      <header className="border-b border-border py-6 px-4">
        <div className="max-w-6xl mx-auto">
          <button
            onClick={() => setLocation("/")}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
          >
            ← Back to Landing Page
          </button>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">
            LITL Wordmark Variations
          </h1>
          <p className="text-muted-foreground mt-2">
            Choose the wordmark that best represents the LITL brand.
          </p>
        </div>
      </header>

      {/* Wordmarks Grid */}
      <main className="flex-1 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {wordmarks.map((wordmark) => (
              <div
                key={wordmark.id}
                className={`border-2 p-6 rounded-lg transition-all ${
                  wordmark.recommended
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary"
                }`}
              >
                {wordmark.recommended && (
                  <div className="inline-block bg-primary text-primary-foreground px-3 py-1 rounded text-xs font-semibold mb-4">
                    Recommended
                  </div>
                )}
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {wordmark.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-6">
                  {wordmark.description}
                </p>
                <div className="bg-white rounded-lg p-8 mb-6 flex items-center justify-center min-h-48">
                  <img
                    src={wordmark.image}
                    alt={wordmark.title}
                    className="max-w-full max-h-40 object-contain"
                  />
                </div>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    // In a real app, this would save the selection
                    alert(`Selected: ${wordmark.title}`);
                  }}
                >
                  Select This Wordmark
                </Button>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-4 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© 2026 LITL LLC. All rights reserved.</p>
          <div className="flex gap-4 text-xs md:text-sm">
            <a href="#" className="hover:text-foreground transition-colors">
              Twitter
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Instagram
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
