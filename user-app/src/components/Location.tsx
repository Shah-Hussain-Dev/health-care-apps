import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Button,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { getCurrentLocation, requestLocation } from 'utils/geoLoaction/localtionUtils';

const Location = () => {
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchLocation = async () => {
      const granted = await requestLocation();
      if (granted) {
        getCurrentLocation(setLoading, setLocation);
      }
    };

    fetchLocation();
  }, []);

  const handleRefreshLocation = async () => {
    const granted = await requestLocation();
    if (granted) {
      getCurrentLocation(setLoading, setLocation);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Current Location</Text>
      {loading ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : location ? (
        <View style={styles.locationContainer}>
          <Text style={styles.locationText}>Latitude: {location.latitude}</Text>
          <Text style={styles.locationText}>Longitude: {location.longitude}</Text>
          <Text style={styles.locationText}>Address: {location.address}</Text>
        </View>
      ) : (
        <Text style={styles.errorText}>Location not available</Text>
      )}
      <Button title="Refresh Location" onPress={handleRefreshLocation} />
    </View>
  );
};

export default Location;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  title: {
    fontSize: 24,
    marginBottom: 16,
  },
  locationContainer: {
    marginBottom: 16,
  },
  locationText: {
    fontSize: 16,
    marginBottom: 8,
  },
  errorText: {
    fontSize: 16,
    color: 'red',
    marginBottom: 16,
  },
});
