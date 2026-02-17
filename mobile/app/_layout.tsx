import { Stack } from "expo-router";
import { AuthProvider, useAuth } from "../context/AuthContext";
import { TouchableOpacity, Text, View } from "react-native";
import { useRouter } from "expo-router";

function HeaderRight() {
  const { logout } = useAuth();
  const router = useRouter();

  return (
    <View style={{ flexDirection: "row", alignItems: "center" }}>
      <TouchableOpacity
        onPress={() => router.push("/wishlist")}
        style={{
          marginRight: 15,
          paddingVertical: 6,
          paddingHorizontal: 10,
          backgroundColor: "rgba(255,255,255,0.2)",
          borderRadius: 8
        }}
      >
        <Text style={{ color: "#fff", fontWeight: "600" }}>
          ❤️ Wishlist
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={logout}
        style={{
          paddingVertical: 6,
          paddingHorizontal: 10,
          backgroundColor: "#ff4757",
          borderRadius: 8
        }}
      >
        <Text style={{ color: "#fff", fontWeight: "600" }}>
          Logout
        </Text>
      </TouchableOpacity>
    </View>
  );
}

function LayoutWithAuth() {
  return (
    <Stack
     screenOptions={{
      headerStyle: { backgroundColor: "#4b7bec" },
      headerTintColor: "#fff",
      headerTitleStyle: { fontWeight: "bold", fontSize: 18 },
      headerTitleAlign: "center",
      headerRight: () => <HeaderRight />
    }}
    >
      <Stack.Screen name="login" options={{ headerShown: false }} />
      <Stack.Screen name="register" options={{ headerShown: false }} />
      <Stack.Screen
        name="products"
        options={{ headerRight: () => <HeaderRight /> }}
      />
      <Stack.Screen
        name="wishlist"
        options={{ headerRight: () => <HeaderRight /> }}
      />
      <Stack.Screen
        name="product/[id]"
        options={{ headerRight: () => <HeaderRight /> }}
      />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <LayoutWithAuth />
    </AuthProvider>
  );
}