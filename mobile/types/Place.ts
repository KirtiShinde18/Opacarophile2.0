// 🌸 CREATE / UPDATE REQUEST
export type PLACE_REQUEST = {
  name: string
  caption: string
  title: string
  desc: string

  bestTime: string
  budget: string
  days: string
  mood?: string

  categories: string

  fromDate: string
  toDate: string

  video?: string[] | string | { url: string }[]

  instaURL: string
  locationURL: string

  coverImage?: File | string
  image?: File | string
}



// 🌸 SINGLE PLACE
export type PLACE = {
  _id: string

  name: string
  caption: string
  title: string
  desc: string

  bestTime: string
  budget: string
  days: string
  mood?: string

  categories: string

  coverImage: string
  image: string

  video?: string[] | string | { url: string }[]   // ✅ ADD THIS


  fromDate: string
  toDate: string

  instaURL: string
  locationURL: string

  createdAt?: string
  updatedAt?: string
}



// 🌸 API RESPONSE
export type PLACE_RESPONSE = {
  message: string
  result:  PLACE[]
}


// ------------------------------- PLACES OF PLACE ------------------------------- 

export interface PlaceImage {
  url: string
  public_id?: string
}

export type PLACES_OF_PLACE_REQUEST = {
  title: string
  desc: string
  category: string
  day: string
  instaURL: string
  locationURL: string
  hero: File | string
  image?: PlaceImage[]
}

// ✨ PlacesOfPlace Response Type
export type PLACES_OF_PLACE = {
  _id: string
  title: string
  desc: string
  category: string
  day: string
  instaURL: string
  locationURL: string
  hero: string
  image: PlaceImage[]
  createdAt?: string
  updatedAt?: string
}

// ✨ API Response Wrapper
export type PLACES_OF_PLACE_RESPONSE = {
  message: string
  result: PLACES_OF_PLACE[]
}