import { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator
} from "react-native";
import axios from "axios";
import { useRouter } from "expo-router";
import { useAuth } from "../context/AuthContext";

export default function Products() {
  const router = useRouter();
  const { token } = useAuth();

  const [products, setProducts] = useState<any[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (!token) return;

    const loadData = async () => {
      setLoading(true);
      await Promise.all([fetchProducts(), fetchFavorites()]);
      setLoading(false);
    };

    loadData();
  }, [token]);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/products", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProducts(res.data.products);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchFavorites = async () => {
    try {
      const res = await axios.get("http://localhost:5000/users/me", {
        headers: { Authorization: `Bearer ${token}` }
      });

      const favIds = res.data.favorites.map((item: any) => item._id);
      setFavorites(favIds);
    } catch (err) {
      console.log(err);
    }
  };

  const toggleFavorite = async (id: string) => {
    try {
      await axios.post(
        `http://localhost:5000/products/${id}/favorite`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      await fetchFavorites();
    } catch (err) {
      console.log(err);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await Promise.all([fetchProducts(), fetchFavorites()]);
    setRefreshing(false);
  };

  if (!token) return null;

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#4b7bec" />
      </View>
    );
  }

  const renderItem = ({ item }: any) => {
    const isFav = favorites.includes(item._id);

    return (
      <View style={styles.card}>
        <View style={styles.imageContainer}>
          <Image source={{ uri: item.image }} style={styles.image} />

          {/* Floating Heart */}
          <TouchableOpacity
            style={styles.heartBtn}
            onPress={() => toggleFavorite(item._id)}
          >
            <Text style={{ fontSize: 20 }}>
              {isFav ? "❤️" : "🤍"}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.price}>₹ {item.price}</Text>

          <TouchableOpacity
            style={styles.viewBtn}
            onPress={() =>
              router.push({
                pathname: "/product/[id]",
                params: { id: item._id }
              })
            }
          >
            <Text style={styles.viewBtnText}>View Details</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Wishlist Button */}
      <TouchableOpacity
        style={styles.wishlistBtn}
        onPress={() => router.push("/wishlist")}
      >
        <Text style={styles.wishlistText}>
          ❤️ View My Wishlist
        </Text>
      </TouchableOpacity>

      <FlatList
        data={products}
        keyExtractor={(item) => item._id}
        renderItem={renderItem}
        refreshing={refreshing}
        onRefresh={onRefresh}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#f2f4f8"
  },

  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },

  wishlistBtn: {
    marginBottom: 15,
    backgroundColor: "#dfe4ea",
    padding: 12,
    borderRadius: 10,
    alignItems: "center"
  },

  wishlistText: {
    color: "#4b7bec",
    fontWeight: "600",
    fontSize: 14
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginBottom: 20,
    overflow: "hidden",
    elevation: 4
  },

  imageContainer: {
    position: "relative"
  },

  image: {
    width: "100%",
    height: 210
  },

  heartBtn: {
    position: "absolute",
    top: 12,
    right: 12,
    backgroundColor: "rgba(255,255,255,0.9)",
    padding: 8,
    borderRadius: 30
  },

  content: {
    padding: 15
  },

  title: {
    fontSize: 17,
    fontWeight: "600"
  },

  price: {
    marginTop: 5,
    fontSize: 14,
    color: "#666"
  },

  viewBtn: {
    marginTop: 15,
    backgroundColor: "#4b7bec",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center"
  },

  viewBtnText: {
    color: "#fff",
    fontWeight: "600"
  }
});