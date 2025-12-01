import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProfileScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1, backgroundColor: "#f5f5f5", padding: 20 }}>
        <Text style={{ fontSize: 24, fontWeight: "bold", marginBottom: 20 }}>Profile</Text>

        <View style={styles.profileCard}>
          <Image source={require("../../assets/icon/owi.jpeg")} style={styles.avatar} />
          <Text style={styles.name}>King Oslo</Text>
          <Text style={styles.email}>kingoslo_diningrat111@gmail.com</Text>
        </View>

        <View style={{ gap: 20 }}>
          <MenuItem icon="person-circle-outline" text="Edit Profile" />
          <MenuItem icon="help-circle-outline" text="Bantuan" />
          <MenuItem icon="language-outline" text="Bahasa" />
          <MenuItem icon="lock-closed-outline" text="Ganti Password" />

          <TouchableOpacity style={[styles.menuItem, { marginTop: 20 }]}>
            <View style={styles.menuLeft}>
              <Ionicons name="log-out-outline" size={26} color="red" />
              <Text style={[styles.menuText, { color: "red" }]}>Keluar</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

type MenuItemProps = {
  icon: keyof typeof Ionicons.glyphMap;
  text: string;
};

function MenuItem({ icon, text }: MenuItemProps) {
  return (
    <TouchableOpacity style={styles.menuItem}>
      <View style={styles.menuLeft}>
        <Ionicons name={icon} size={26} color="#1e88e5" />
        <Text style={styles.menuText}>{text}</Text>
      </View>
      <Ionicons name="chevron-forward" size={22} color="#777" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  profileCard: {
    backgroundColor: "#ffffffff",
    padding: 20,
    borderRadius: 15,
    alignItems: "center",
    marginBottom: 25,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 5,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 10,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
  },
  email: {
    color: "gray",
    marginTop: 3,
  },
  menuItem: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  menuLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },
  menuText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1d1d1dff",
  },
});
