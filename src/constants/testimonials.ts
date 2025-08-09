import image1 from "@/assets/images/testimonial-1.webp"

export const TESTIMONIALS_SECTION_TITLE = "Some nice words from my past clients"

export const DUMMY_TESTIMONIALS = [
  {
    name: "Emily Watson",
    company: "Studio Minimal", 
    role: "Creative Director",
    quote:
      "The collaborative process was amazing. Alex brought lots of fresh perspectives and innovative solutions.",
    image: image1,
    imagePositionY: 0.55,
  },
] as const
