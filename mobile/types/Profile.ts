export type COMMON_RESPONSE = {
    message: string
}

export type Profile = {
    _id?: string
    name: string
    title: string
    caption: string
    dob : string
    mobile : string
    githubURL : string
    instaURL: string
    profileImage: string
}


export interface CREATE_PROFILE_REQUEST {
    _id?: string
    name: string
    title: string
    caption: string
    dob : string
    mobile : string
    githubURL : string
    instaURL: string
    profileImage: string
}

export type READ_PROFILE_RESPONSE = {
    result: [{
        _id?: string
        name: string
        title: string
        caption: string
        dob : string
        mobile : string
        githubURL : string
        instaURL: string
        profileImage: string
    }]
}


export interface UPDATE_PROFILE_REQUEST extends CREATE_PROFILE_REQUEST{
    _id: string,
}

export type DELETE_PROFLE_REQUEST = {
    _id: string,
}