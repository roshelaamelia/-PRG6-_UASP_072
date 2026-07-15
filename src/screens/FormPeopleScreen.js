import React, { useEffect, useState } from "react";
import { Alert, ScrollView, StyleSheet, View, Image } from "react-native";
import { Button, TextInput, Text } from "react-native-paper";
import * as ImagePicker from "expo-image-picker";
import PeoplesService from "../services/PeoplesService";

const getPeopleId = (person) => person?.id ?? person?._id ?? person?.peopleId ?? person?.people_id ?? person?.idPeople ?? person?.idUser;

export default function FormPeopleScreen({ navigation, route }) {
  const existingPeople = route.params?.people;
  const [namaUser, setNamaUser] = useState("");
  const [jenisUser, setJenisUser] = useState("");
  const [hubunganUser, setHubunganUser] = useState("");
  const [fotoUser, setFotoUser] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (existingPeople) {
      setNamaUser(existingPeople.namaUser || "");
      setJenisUser(existingPeople.jenisUser || "");
      setHubunganUser(existingPeople.hubunganUser || "");
      setFotoUser(existingPeople.fotoUser || "");
    }
  }, [existingPeople]);

  const takePhoto = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (permission.status !== "granted") {
      Alert.alert("Izin ditolak", "Aplikasi perlu izin kamera untuk mengambil foto");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 0.7,
    });

    if (!result.canceled) {
      setFotoUser(result.assets[0].uri);
    }
  };

  const savePeople = async () => {
    if (!namaUser.trim() || !jenisUser.trim() || !hubunganUser.trim()) {
      Alert.alert("Error", "Semua field harus diisi");
      return;
    }

    const payload = {
      namaUser: namaUser.trim(),
      jenisUser: jenisUser.trim(),
      hubunganUser: hubunganUser.trim(),
      fotoUser,
    };

    try {
      setLoading(true);
      const personId = getPeopleId(existingPeople);

      if (existingPeople) {
        if (!personId) {
          Alert.alert("Error", "Data people tidak memiliki ID yang valid");
          return;
        }

        await PeoplesService.update(personId, payload);
        Alert.alert("Sukses", "Data people berhasil diperbarui");
      } else {
        await PeoplesService.create(payload);
        Alert.alert("Sukses", "Data people berhasil disimpan");
      }
      navigation.navigate("People");
    } catch (error) {
      const message = error?.response?.data?.message || error?.message || "Silakan coba lagi";
      Alert.alert("Error", existingPeople ? `Gagal memperbarui data. ${message}` : `Gagal menyimpan data. ${message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{existingPeople ? "Edit People" : "Tambah People"}</Text>
      <TextInput label="Nama People" value={namaUser} onChangeText={setNamaUser} style={styles.input} mode="outlined" />
      <TextInput label="Jenis People" value={jenisUser} onChangeText={setJenisUser} style={styles.input} mode="outlined" />
      <TextInput label="Hubungan People" value={hubunganUser} onChangeText={setHubunganUser} style={styles.input} mode="outlined" />

      <Button mode="contained" onPress={takePhoto} style={styles.button}>
        Ambil Foto
      </Button>

      {fotoUser ? (
        <View style={styles.imageWrapper}>
          <Image source={{ uri: fotoUser }} style={styles.image} />
        </View>
      ) : null}

      <Button mode="contained" onPress={savePeople} loading={loading} style={styles.button}>
        Simpan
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
    marginTop: 8,
    marginBottom: 8,
  },
  imageWrapper: {
    marginVertical: 12,
    alignItems: "center",
  },
  image: {
    width: "100%",
    height: 220,
    borderRadius: 12,
  },
});
