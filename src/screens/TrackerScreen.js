import React, { useCallback, useState } from "react";
import { Alert, ScrollView, StyleSheet, View } from "react-native";
import { ActivityIndicator, Button, Card, Text } from "react-native-paper";
import { useFocusEffect } from "@react-navigation/native";
import TrackersService from "../services/TrackersService";

export default function TrackerScreen({ navigation }) {
  const [trackers, setTrackers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTrackers = async () => {
    try {
      setLoading(true);
      const response = await TrackersService.getAll();
      setTrackers(response.data || []);
    } catch (error) {
      Alert.alert("Error", "Gagal mengambil data tracker");
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchTrackers();
    }, [])
  );

  return (
    <ScrollView style={styles.container}>
      <View key="header" style={styles.header}>
        <Text style={styles.title}>Data Tracker</Text>
        <Button mode="contained" onPress={() => navigation.navigate("FormTracker")}>Tambah Tracker</Button>
      </View>

      {loading ? (
        <ActivityIndicator key="loader" style={styles.loader} size="large" />
      ) : trackers.length === 0 ? (
        <Text key="empty" style={styles.emptyText}>Belum ada data tracker.</Text>
      ) : (
        trackers.map((item, index) => (
          <Card key={item.idTrs ?? item._id ?? `tracker-${index}`} style={styles.card}>
            <Card.Content>
              <Text style={styles.name}>User ID: {item.idUser}</Text>
              <Text style={styles.meta}>Latitude: {item.latLoc}</Text>
              <Text style={styles.meta}>Longitude: {item.lngLoc}</Text>
            </Card.Content>
          </Card>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f7f9fc",
  },
  header: {
    marginBottom: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 8,
  },
  card: {
    marginBottom: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 4,
  },
  meta: {
    fontSize: 14,
    color: "#555",
  },
  loader: {
    marginTop: 20,
  },
  emptyText: {
    textAlign: "center",
    marginTop: 20,
    color: "#777",
  },
});
