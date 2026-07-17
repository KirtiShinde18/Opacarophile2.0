import { NavigationProp } from "@react-navigation/native";

export type AppNavigation = NavigationProp<{
    fe1: undefined
    fe2: undefined
    fe3: undefined
    landing: undefined
    home: undefined
    about: undefined
    destinations: undefined
    contact: undefined
    AdminProfileForm: undefined
    DailyItineraryList: { tripId: string }
    DayDetails: { dayId: string; tripId: string }
}>