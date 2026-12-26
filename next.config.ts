import type { NextConfig } from "next";

// Legacy route disposition (master handoff §14): theme-demo / duplicate routes
// redirect to genuinely equivalent approved content; nothing redirects to home
// except the duplicate demo homepage.
const redirects: [string, string][] = [
  ["/admission", "/about-us/admission/"],
  ["/about-us", "/about/"],
  ["/about-us/at-a-glance", "/about/"],
  ["/about-us/vision-and-mission", "/about/"],
  ["/about-us/history", "/about/"],
  ["/about-us/principals-message", "/principal/"],
  ["/about-us/faculty-and-staff", "/staff/"],
  ["/about-us/map-and-directions", "/contact-us/"],
  ["/about-us/accreditation", "/mandatory-public-disclosure/"],
  ["/school-life/after-school", "/school-life/"],
  ["/school-life/art", "/school-life/"],
  ["/school-life/athletics", "/sports-activities/"],
  ["/school-life/school-fee", "/mandatory-public-disclosure/"],
  ["/school-life/school-menu", "/school-life/"],
  ["/sample-page", "/about/"],
  ["/home-alt", "/"],
  ["/academics", "/curriculum/"],
  ["/academics/single-class-alt", "/curriculum/"],
  ["/academics/single-class", "/curriculum/"],
  ["/academics/graduate", "/curriculum/"],
  ["/academics/middle-school", "/curriculum/"],
  ["/academics/elementary", "/curriculum/"],
  ["/academics/preschool", "/curriculum/"],
  ["/gallery-icon", "/gallery/"],
  ["/gallery-alt", "/gallery/"],
  ["/contact", "/contact-us/"],
  ["/author/admin", "/news/"],
];

const nextConfig: NextConfig = {
  trailingSlash: true,
  async redirects() {
    return [
      ...redirects.map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },
};

export default nextConfig;
