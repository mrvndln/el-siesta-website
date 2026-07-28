export interface Room {
  id: number;
  name: string;
  description: string;
  image: string;
  guests: string;
  bed: string;
}

export const FEATURED_ROOMS: Room[] = [
  {
    id: 1,
    name: "Deluxe Room",
    description:
      "A cozy and elegant room perfect for couples or solo travelers.",
    image: "/images/rooms/sample-room1.jpeg",
    guests: "2 Guests",
    bed: "1 Queen Bed",
  },
  {
    id: 2,
    name: "Family Suite",
    description:
      "Spacious accommodations designed for families and group vacations.",
    image: "/images/rooms/sample-room2.jpeg",
    guests: "4 Guests",
    bed: "2 Queen Beds",
  },
  {
    id: 3,
    name: "Pool View Room",
    description:
      "Wake up with beautiful views overlooking the resort swimming pool.",
    image: "/images/rooms/sample-room3.jpeg",
    guests: "2 Guests",
    bed: "1 King Bed",
  },
];
