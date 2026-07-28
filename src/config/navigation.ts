export interface NavigationItem {
  label: string;
  href: string;
}

export const NAVIGATION: NavigationItem[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Rooms",
    href: "/rooms",
  },
  {
    label: "Amenities",
    href: "/amenities",
  },
  {
    label: "Gallery",
    href: "/gallery",
  },
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];
