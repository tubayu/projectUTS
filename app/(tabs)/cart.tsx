import React from "react";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CartScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1, backgroundColor: "#f5f5f5", padding: 20 }}>
        {/* TITLE */}
        <Text style={{ fontSize: 24, fontWeight: "bold", marginBottom: 20 }}>Cart</Text>

        {/* CART LIST */}
        <ScrollView style={styles.cartList}>
          {/* ITEM 1 */}
          <View style={styles.cartItem}>
            <Image source={require("../../assets/shoes/sepatu1.jpeg")} style={styles.itemImage} />

            <View style={styles.itemInfo}>
              <Text style={styles.itemTitle}>Nike Air Jordan 1 High "Chicago Red Toe"</Text>
              <Text style={styles.itemPrice}>Rp 2.450.000</Text>
            </View>

            <TouchableOpacity>
              <Text style={styles.deleteText}>Hapus</Text>
            </TouchableOpacity>
          </View>

          {/* ITEM 2 */}
          <View style={styles.cartItem}>
            <Image source={require("../../assets/shoes/sepatu3.jpg")} style={styles.itemImage} />

            <View style={styles.itemInfo}>
              <Text style={styles.itemTitle}>Nike Air Jordan 1 Low "University Blue"</Text>
              <Text style={styles.itemPrice}>Rp 2.279.400</Text>
            </View>

            <TouchableOpacity>
              <Text style={styles.deleteText}>Hapus</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

        {/* SUMMARY */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={styles.summaryValue}>Rp 4.729.400</Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Ongkos Kirim</Text>
            <Text style={styles.summaryValue}>Rp 20.000</Text>
          </View>

          <View style={styles.summaryRowTotal}>
            <Text style={styles.summaryTotalLabel}>Total</Text>
            <Text style={styles.summaryTotalValue}>Rp 4.709.400</Text>
          </View>

          <TouchableOpacity style={styles.checkoutBtn}>
            <Text style={styles.checkoutText}>Checkout</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  cartList: {
    flex: 1,
  },
  cartItem: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  itemImage: {
    width: 70,
    height: 70,
    borderRadius: 10,
  },
  itemInfo: {
    flex: 1,
    marginLeft: 15,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: "600",
  },
  itemPrice: {
    color: "gray",
    marginTop: 5,
  },
  deleteText: {
    color: "red",
    fontWeight: "bold",
  },

  // SUMMARY
  summaryCard: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    marginTop: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  summaryLabel: {
    fontSize: 16,
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: "bold",
  },
  summaryRowTotal: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  summaryTotalLabel: {
    fontSize: 18,
    fontWeight: "bold",
  },
  summaryTotalValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1e88e5",
  },
  checkoutBtn: {
    backgroundColor: "#1e88e5",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  checkoutText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
