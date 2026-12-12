// Main navigation (header menu, 404 page).
export const routes = [
  {
    link: "/",
    label: "Home",
  },
  {
    link: "/case-studies",
    label: "Case Studies",
  },
  {
    link: "/portfolio",
    label: "Portfolio",
  },
  {
    link: "/blogs",
    label: "Blog",
  },
  {
    link: "/contact#about",
    label: "About",
  },
  {
    link: "/contact",
    label: "Contact",
  },
];

// Footer links: main navigation plus Resume.
export const footerRoutes = [
  ...routes,
  {
    link: "/resume",
    label: "Resume",
  },
];
