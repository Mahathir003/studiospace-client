export interface StudioReview {
  userName: string;
  userAvatar?: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Studio {
  _id: string;
  title: string;
  category:
    | "Photo Studios"
    | "Sound Stages"
    | "Podcast Rooms"
    | "Music Suites"
    | "Art Workshops";
  hourlyRate: number;
  securityDeposit: number;
  maxCapacity: number;
  location: string;
  imageUrl: string;
  gallery?: string[];
  amenities: string[];
  overview: string;
  ownerName: string;
  ownerEmail?: string;
  ownerPhoto?: string;
  isOwner?: boolean;
  rating: number;
  reviews?: StudioReview[];
  createdAt?: string;
}

export interface Booking {
  _id: string;
  studioId: string;
  studioTitle: string;
  studioImage: string;
  studioLocation: string;
  ownerEmail?: string;
  hourlyRate: number;
  userName: string;
  userEmail: string;
  date: string;
  startTime: string;
  endTime: string;
  totalHours: number;
  totalCost: number;
  status: "Pending" | "Confirmed" | "Completed" | "Cancelled";
  createdAt: string;
}
