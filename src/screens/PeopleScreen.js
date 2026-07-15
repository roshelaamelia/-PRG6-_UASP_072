import React, { useCallback, useState } from "react";
import { Alert, ScrollView, StyleSheet, View } from "react-native";
import { ActivityIndicator, Button, Card, Text } from "react-native-paper";
import { useFocusEffect } from "@react-navigation/native";
import PeoplesService from "../services/PeoplesService";

const getPeopleId = (person) => person?.id ?? person?._id ?? person?.peopleId ?? person?.people_id ?? person?.idPeople ?? person?.idUser;

export default function PeopleScreen({ navigation }) {
  const [people, setPeople] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPeople = async () => {
    try {
      setLoading(true);
      const response = await PeoplesService.getAll();
      setPeople(response.data || []);
    } catch (error) {
      Alert.alert("Error", "Gagal mengambil data people");
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchPeople();
    }, [])
  );

  const handleDelete = (id) => {
    Alert.alert("Hapus Data", "Yakin ingin menghapus data ini?", [
      { text: "Batal", style: "cancel" },
      {
        text: "Hapus",
        style: "destructive",
        onPress: async () => {
          try {
            await PeoplesService.delete(id);
            fetchPeople();
          } catch (error) {
            const message = error?.response?.data?.message || error?.message || "Silakan coba lagi";
            Alert.alert("Error", `Gagal menghapus data. ${message}`);
          }
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      <View key="header" style={styles.header}>
        <Text style={styles.title}>Data People</Text>
        <Button mode="contained" onPress={() => navigation.navigate("FormPeople")}>Tambah People</Button>
      </View>

      <Button key="tracker-button" mode="outlined" onPress={() => navigation.navigate("Tracker")} style={styles.secondaryButton}>
        Lihat Tracker
      </Button>

      {loading ? (
        <ActivityIndicator key="loader" style={styles.loader} size="large" />
      ) : people.length === 0 ? (
        <Text key="empty" style={styles.emptyText}>Belum ada data people.</Text>
      ) : (
        people.map((item) => (
          <Card key={item.id || item._id} style={styles.card}>
            <Card.Content>
              <Text style={styles.name}>{item.namaUser}</Text>
              <Text style={styles.meta}>Jenis: {item.jenisUser}</Text>
              <Text style={styles.meta}>Hubungan: {item.hubunganUser}</Text>
            </Card.Content>
            <Card.Actions>
              <Button onPress={() => navigation.navigate("FormPeople", { people: item })}>Edit</Button>
              <Button onPress={() => handleDelete(getPeopleId(item))}>Hapus</Button>
            </Card.Actions>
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
  secondaryButton: {
    marginBottom: 12,
  },
  card: {
    marginBottom: 12,
  },
  name: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 4,
  },
  meta: {
    fontSize: 14,
    color: "#555",
    marginBottom: 2,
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
