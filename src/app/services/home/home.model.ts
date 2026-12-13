// export interface HomeResponse {
//   banners: Banner[];
//   corners: Corner[];
//   counter: Counter;
//   events: EventItem[];
//   gallery: Gallery;
//   history: History[];
//   members: Members;
//   notices: Notice[];
//   programs: Program[];
//   settings: Setting;
//   speaches: Speach[];
//   reviews: Review[];
//   tutorials: Tutorials;
// }

// /* ---------- BASIC ---------- */

// export interface Banner {
//   id: number;
//   status: boolean;
//   thumbnail: string;
// }

// export interface Corner {
//   id: number;
//   title: string;
//   icon: string;
// }

// export interface Counter {
//   id: number;
// }

// /* ---------- EVENTS ---------- */

// export interface EventItem {
//   id: number;
//   title: string;
//   description: string;
//   type?: string;
//   prize?: string;
//   link?: string;
//   started_at?: string;
//   images: string[];
// }

// /* ---------- GALLERY ---------- */

// export interface Gallery {
//   images: MediaItem[];
//   videos: MediaItem[];
// }

// export interface MediaItem {
//   id: number;
//   title: string;
//   file: string;
// }

// /* ---------- HISTORY ---------- */

// export interface History {
//   id: number;
//   title: string;
//   description: string;
//   thumbnail: string;
// }

// /* ---------- MEMBERS ---------- */

// export interface Members {
//   teachers: Member[];
//   management: Member[];
// }

// export interface Member {
//   id: number;
//   name: string;
//   designation: string;
//   phone?: string;
//   social_links?: any;
//   image: string;
// }

// /* ---------- OTHERS ---------- */

// export interface Notice {
//   id: number;
//   title: string;
//   notice: string;
// }

// export interface Program {
//   id: number;
//   title: string;
//   description: string;
//   started_at?: string;
//   thumbnail: string;
// }

// export interface Setting {
//   institute_name: string;
//   phone?: string;
//   email?: string;
//   logo?: string;
//   meta_image?: string;
//   social_links?: any;
// }

// export interface Speach {
//   id: number;
//   name: string;
//   designation: string;
//   speach: string;
//   image: string;
// }

// export interface Review {
//   id: number;
//   name: string;
//   address?: string;
//   reviews: string;
//   profile_image: string;
// }

// export interface Tutorials {
//   online_class: Tutorial[];
//   how_to_use: Tutorial[];
// }

// export interface Tutorial {
//   id: number;
//   title: string;
//   file: string;
// }









export interface HomeResponse {
  banners: Banner[];
  corners: Corner[];
  counter: Counter;
  events: EventItem[];
  gallery: Gallery;
  history: History[];
  members: Members;
  notices: Notice[];
  programs: Program[];
  settings: Setting;
  speaches: Speach[];
  reviews: Review[];
  tutorials: Tutorials;
}

/* ---------- BASIC ---------- */
export interface Banner {
  id: number;
  status: boolean;
  thumbnail: string;
}

export interface Corner {
  id: number;
  title: string;
  icon: string;
}

/* ---------- COUNTER ---------- */
export interface Counter {
  id: number;
  statistics: CounterItem[];
  classes: CounterItem[];
  attendances: CounterItem[];
}

export interface CounterItem {
  title: string;
  value: number;
}

/* ---------- EVENTS ---------- */
export interface EventItem {
  id: number;
  title: string;
  description: string;
  type?: string;
  prize?: string;
  link?: string;
  started_at?: string;
  images: string[];
}

/* ---------- GALLERY ---------- */
export interface Gallery {
  images: MediaItem[];
  videos: MediaItem[];
}

export interface MediaItem {
  id: number;
  title: string;
  file: string;
}

/* ---------- HISTORY ---------- */
export interface History {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
}

/* ---------- MEMBERS ---------- */
export interface Members {
  teachers: Member[];
  management: Member[];
}

export interface Member {
  id: number;
  name: string;
  designation: string;
  phone?: string;
  social_links?: any;
  image: string;
}

/* ---------- OTHERS ---------- */
export interface Notice {
  id: number;
  title: string;
  notice: string;
}

export interface Program {
  id: number;
  title: string;
  description: string;
  started_at?: string;
  thumbnail: string;
}

export interface Setting {
  id?: number;
  institute_name: string;
  color?: string;
  phone?: string;
  email?: string;
  logo?: string;
  meta_image?: string;
  social_links?: any;
}

export interface Speach {
  id: number;
  name: string;
  designation: string;
  speach: string;
  image: string;
}

export interface Review {
  id: number;
  name: string;
  address?: string;
  reviews: string;
  profile_image: string;
}

export interface Tutorials {
  online_class: Tutorial[];
  how_to_use: Tutorial[];
}

export interface Tutorial {
  id: number;
  title: string;
  file: string;
}
