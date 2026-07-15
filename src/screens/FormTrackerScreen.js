import React, { useState } from "react";
import { Alert, ScrollView, StyleSheet, View } from "react-native";
import { Button, Text, TextInput } from "react-native-paper";
import * as Location from "expo-location";
import TrackersService from "../services/TrackersService";

export default function FormTrackerScreen({ navigation }) {
  const [idUser, setIdUser] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [loading, setLoading] = useState(false);

  const getCurrentLocation = async () => {
    const permission = await Location.requestForegroundPermissionsAsync();
    if (permission.status !== "granted") {
      Alert.alert("Izin ditolak", "Aplikasi perlu izin lokasi untuk mengambil koordinat");
      return;
    }

    const location = await Location.getCurrentPositionAsync({});
    setLatitude(location.coords.latitude.toString());
    setLongitude(location.coords.longitude.toString());
  };

  const saveTracker = async () => {
    if (!idUser.trim() || !latitude || !longitude) {
      Alert.alert("Error", "ID user dan koordinat lokasi harus diisi");
      return;
    }

    try {
      setLoading(true);
      await TrackersService.create({
        idUser: parseInt(idUser),
        latLoc: parseFloat(latitude),
        lngLoc: parseFloat(longitude),
      });
      Alert.alert("Sukses", "Tracker berhasil disimpan");
      navigation.navigate("Tracker");
    } catch (error) {
      Alert.alert("Error", "Gagal menyimpan tracker");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Tambah Tracker</Text>
      <TextInput label="ID User" value={idUser} onChangeText={setIdUser} style={styles.input} mode="outlined" />

      <Button mode="contained" onPress={getCurrentLocation} style={styles.button}>
        Ambil Lokasi Saat Ini
      </Button>

      <View style={styles.coordBox}>
        <Text style={styles.coordLabel}>Latitude: {latitude || "-"}</Text>
        <Text style={styles.coordLabel}>Longitude: {longitude || "-"}</Text>
      </View>

      <Button mode="contained" onPress={saveTracker} loading={loading} style={styles.button}>
        Simpan Tracker
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f7f9fc",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 12,
  },
  input: {
    marginBottom: 12,
  },
  button: {
    marginBottom: 12,
  },
  coordBox: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  coordLabel: {
    fontSize: 15,
    marginBottom: 4,
  },
});
