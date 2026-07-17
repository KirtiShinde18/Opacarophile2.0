export type TRIP_REQUEST = {
  name: string
  title: string
  desc: string
  categories: string
  fromDate: string
  toDate: string
  githubURL: string
  instaURL: string
  locationURL: string
  tripImage?: File | string
}

// ✨ Trip Response Type
export type TRIP = {
  _id: string
  name: string
  title: string
  desc: string
  categories: string
  fromDate: string
  toDate: string
  githubURL: string
  instaURL: string
  locationURL: string
  tripImage: string
  createdAt?: string
  updatedAt?: string
}

// ✨ API Response Wrapper :
export type TRIP_RESPONSE = {
  message: string
  result: TRIP[]
}