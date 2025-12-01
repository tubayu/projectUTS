import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import React from "react";
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView style={{ flex: 1, backgroundColor: "#f5f5f5", padding: 20 }}>
        {/* HEADER */}
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
          <Image source={require("../../assets/logo.png")} style={{ width: 80, height: 80 }} />

          <View style={{ flexDirection: "row", alignItems: "center", gap: 25 }}>
            <TouchableOpacity>
              <Ionicons name="notifications" size={29} color="#343434ff" />
            </TouchableOpacity>
            <Image source={require("../../assets/icon/owi.jpeg")} style={{ width: 70, height: 70, borderRadius: 70 / 2, borderWidth: 3, borderColor: "#6a6a6aff" }} />
          </View>
        </View>

        {/* SEARCH BAR */}
        <View style={{ flexDirection: "row", marginTop: 30, gap: 10 }}>
          <TextInput
            placeholder="Cari sepatu..."
            style={{
              flex: 1,
              borderWidth: 1,
              borderColor: "#ccc",
              borderRadius: 10,
              paddingHorizontal: 15,
              paddingVertical: 10,
              backgroundColor: "#fff",
              elevation: 3,
            }}
          />
          <TouchableOpacity style={{ backgroundColor: "#1e88e5", paddingHorizontal: 18, borderRadius: 10, justifyContent: "center", elevation: 3 }}>
            <Text style={{ color: "#fff", fontFamily: "Roboto-Regular" }}>Cari</Text>
          </TouchableOpacity>
        </View>

        {/* Kategoti */}
        <View style={{ flexDirection: "row", marginTop: 30, gap: 10 }}>
          <TouchableOpacity style={styles.kategori}>
            <Text style={styles.kategoriText}>All</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.kategori}>
            <Text style={styles.kategoriText}>Running</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.kategori}>
            <Text style={styles.kategoriText}>Sneakers</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.kategori}>
            <Text style={styles.kategoriText}>Football</Text>
          </TouchableOpacity>
        </View>

        {/* CARD PRODUK */}
        <View style={{ marginTop: 40, gap: 25, marginBottom: 40 }}>
          {/* CARD 1 */}
          <View style={styles.card}>
            <Image source={require("../../assets/shoes/sepatu1.jpeg")} style={styles.image} resizeMode="cover" />

            <Text style={styles.title}>Nike Air Jordan 1 High "Chicago Red Toe"</Text>
            <Text style={styles.price}>Rp 2.450.000</Text>

            <View style={styles.buttonRow}>
              <TouchableOpacity style={styles.btnTambah}>
                <Text style={styles.btnTambahText}>Tambah</Text>
              </TouchableOpacity>

              <Link href="/detail" asChild>
                <TouchableOpacity style={styles.btnDetail}>
                  <Text style={styles.btnDetailText}>Lihat Detail</Text>
                </TouchableOpacity>
              </Link>
            </View>
          </View>

          {/* CARD 2 */}
          <View style={styles.card}>
            <Image source={require("../../assets/shoes/sepatu2.jpg")} style={styles.image} resizeMode="cover" />

            <Text style={styles.title}>Nike Dunk Low "Panda" atau "Black White"</Text>
            <Text style={styles.price}>Rp 3.990.000</Text>

            <View style={styles.buttonRow}>
              <TouchableOpacity style={styles.btnTambah}>
                <Text style={styles.btnTambahText}>Tambah</Text>
              </TouchableOpacity>

              <Link href="/detail" asChild>
                <TouchableOpacity style={styles.btnDetail}>
                  <Text style={styles.btnDetailText}>Lihat Detail</Text>
                </TouchableOpacity>
              </Link>
            </View>
          </View>

          {/* CARD 3 */}
          <View style={styles.card}>
            <Image source={require("../../assets/shoes/sepatu3.jpg")} style={styles.image} resizeMode="cover" />

            <Text style={styles.title}>Nike Air Jordan 1 Low "University Blue"</Text>
            <Text style={styles.price}>Rp 2.279.400</Text>

            <View style={styles.buttonRow}>
              <TouchableOpacity style={styles.btnTambah}>
                <Text style={styles.btnTambahText}>Tambah</Text>
              </TouchableOpacity>

              <Link href="/detail" asChild>
                <TouchableOpacity style={styles.btnDetail}>
                  <Text style={styles.btnDetailText}>Lihat Detail</Text>
                </TouchableOpacity>
              </Link>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 15,
    elevation: 3,
    marginBottom: 20,
  },
  image: {
    width: "100%",
    height: 180,
    borderRadius: 10,
  },
  title: {
    fontSize: 18,
    fontFamily: "Roboto-Bold",
    marginTop: 10,
  },
  price: {
    fontFamily: "Roboto-Regular",
    fontSize: 16,
    color: "#444",
  },
  buttonRow: {
    flexDirection: "row",
    marginTop: 10,
    gap: 10,
  },
  btnTambah: {
    flex: 1,
    backgroundColor: "#000",
    padding: 10,
    borderRadius: 10,
  },
  btnTambahText: {
    textAlign: "center",
    color: "#fff",
  },
  btnDetail: {
    flex: 1,
    backgroundColor: "#1e88e5",
    padding: 10,
    borderRadius: 10,
  },
  btnDetailText: {
    textAlign: "center",
    color: "#fff",
  },

  kategori: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 10,
    elevation: 3,
  },
  kategoriText: {
    textAlign: "center",
    color: "#000",
    fontFamily: "Roboto-Regular",
    fontSize: 12,
  },
});
