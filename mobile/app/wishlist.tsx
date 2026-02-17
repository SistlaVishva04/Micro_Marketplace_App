import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator
} from "react-native";
import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "expo-router";
import { useAuth } from "../context/AuthContext";

export default function Wishlist() {
  const { token } = useAuth();
  const router = useRouter();

  const [favorites, setFavorites] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) return;

    const loadWishlist = async () => {
      setLoading(true);
      await fetchWishlist();
      setLoading(false);
    };

    loadWishlist();
  }, [token]);

  const fetchWishlist = async () => {
    try {
      const res = await axios.get("http://localhost:5000/users/me", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setFavorites(res.data.favorites);
    } catch (err) {
      console.log(err);
    }
  };

  const removeFavorite = async (id: string) => {
    try {
      await axios.post(
        `http://localhost:5000/products/${id}/favorite`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      await fetchWishlist();
    } catch (err) {
      console.log(err);
    }
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#4b7bec" />
      </View>
    );
  }

  if (favorites.length === 0) {
    return (
      <View style={styles.loader}>
        <Text>No items in wishlist.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={favorites}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.price}>₹ {item.price}</Text>

            <TouchableOpacity
              style={styles.removeBtn}
              onPress={() => removeFavorite(item._id)}
            >
              <Text style={{ color: "#fff" }}>Remove</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12, backgroundColor: "#f5f6fa" },
  loader: { flex: 1, justifyContent: "center", alignItems: "center" },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 3
  },
  image: {
    width: "100%",
    height: 180,
    borderRadius: 8,
    marginBottom: 10
  },
  title: { fontSize: 16, fontWeight: "bold" },
  price: { marginTop: 4, marginBottom: 10 },
  removeBtn: {
    backgroundColor: "#ff4757",
    padding: 10,
    borderRadius: 8,
    alignItems: "center"
  }
});