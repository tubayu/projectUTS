import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function DetailScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ padding: 20 }}>
        <Image source={require("../assets/shoes/sepatu1.jpeg")} style={{ width: "100%", height: 250, borderRadius: 10 }} />

        <Text style={{ fontSize: 24, fontWeight: "bold", marginTop: 20 }}>Nike Air Jordan 1 High "Chicago Red Toe"</Text>

        <Text style={{ fontSize: 18, color: "#444", marginTop: 5 }}>Rp 2.450.000</Text>

        <Text style={{ marginTop: 15, color: "#555" }}>Sepatu klasik yang nyaman digunakan sehari-hari dan cocok untuk kegiatan olahraga.</Text>

        <TouchableOpacity
          style={{
            backgroundColor: "#000",
            marginTop: 30,
            padding: 15,
            borderRadius: 10,
          }}
        >
          <Text style={{ color: "#fff", textAlign: "center", fontSize: 16 }}>Tambah ke Keranjang</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
