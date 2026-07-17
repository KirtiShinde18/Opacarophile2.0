import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Components
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import TravelCategories from './components/TravelCategories';
import HeroCarousel from './components/HeroCarousel';
import QuickActions from './components/QuickActions';
import SpecialOffers from './components/SpecialOffers';
import PopularDestinations from './components/PopularDestinations';
import FeaturedPackages from './components/FeaturedPackages';
import UpcomingTrips from './components/UpcomingTrips';
import WeatherCard from './components/WeatherCard';
import RecentActivity from './components/RecentActivity';
import Testimonials from './components/Testimonials';
import TravelTips from './components/TravelTips';

const ClientHome = ({ navigation }: any) => {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <Header />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <SearchBar />
        <TravelCategories />
        <HeroCarousel />
        <QuickActions />
        <SpecialOffers />
        <PopularDestinations onPlacePress={() => { }} />
        <FeaturedPackages onTripPress={() => { }} />
        <UpcomingTrips />
        <WeatherCard destination="Bali, Indonesia" />
        <RecentActivity />
        <Testimonials />
        <TravelTips />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC'

  },
});

export default ClientHome;
