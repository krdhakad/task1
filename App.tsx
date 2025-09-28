import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
  Dimensions,
  SafeAreaView,
  ToastAndroid,
  ActivityIndicator,
} from "react-native";
import { Images } from "./src/assets";

const { width, height } = Dimensions.get("window");

interface SKUItem {
  SKUID: string;
  Gender?: string;
  Cat?: string;
}

export default function App() {
  const [items, setItems] = useState<SKUItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(
          "https://t03.tryndbuy.com/api/GetMappedSKUDetails",
          {
            headers: { authID: "3c643a25e11144ad" },
          }
        );
        const data = await res.json();
        const parsed = JSON.parse(data);
        if (parsed.MappedSkuList) {
          setItems(parsed.MappedSkuList); 
        }
      } catch (err) {
        ToastAndroid.show(`${err}`,ToastAndroid.SHORT)
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const renderRightMenu = () => {
    if (loading) return <ActivityIndicator size="large" color="#000" />;
    if (error) return <Text>{error}</Text>;

    return (
      <FlatList
        data={items}
        numColumns={2}
        style={styles.rightMenu}
        keyExtractor={(item, index) => String(index)}
        ListHeaderComponent={() => (
          <Text style={{ textAlign: 'left', marginVertical: 10, fontWeight: 'bold',left:10 }}>Types</Text>
        )}
        renderItem={({ item }) => {
          const imgUrl = `https://demo03.tryndbuy.com/images/Th${item.SKUID}.jpg`;
          return (
            <>

            <TouchableOpacity
              onPress={() =>
                ToastAndroid.show(`SKUID: ${item.SKUID}`, ToastAndroid.SHORT)
              }
              style={styles.imageContainer}
            >
              <Image source={{ uri: imgUrl }} style={styles.image} />
            </TouchableOpacity>
            </>
          );
        }}
      />
    );
  };

  const renderBottomMenu = () => {
    const menuItems = [
      { label: "My Wardrobe", icon: Images.cloth },
      { label: "My Profile", icon: Images.Profile },
      { label: "Friends", icon: Images.friendly1 },
    ];

    return (
      <View style={styles.bottomBar}>
        {menuItems.map((item, index) => (
          <TouchableOpacity key={index} style={styles.bottomNavItem}>
            <Image source={item.icon} style={styles.bottomIcon} />
            <Text style={styles.bottomNavText}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.mainContainer}>
        <Image source={Images.modal1} style={styles.model} />
        {renderRightMenu()}
      </View>
      <View style={styles.bottomMenu}>{renderBottomMenu()}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  mainContainer: {
    flex: 9,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  model: {
    width: width * 0.7,
    height: height * 0.7,
    resizeMode: "contain",
  },
  rightMenu: {
    width: width * 0.3,
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.2)",
    padding: 4,
  },
  imageContainer: {
    width: width * 0.12,
    height: width * 0.12,
    borderRadius: (width * 0.12) / 2,
    margin: 5,
    borderWidth: 1,
    borderColor: "#000",
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: "100%",
    height: "100%",
    borderRadius: (width * 0.12) / 2,
    resizeMode: "cover",
  },
  bottomMenu: {
    flex: 1,
    width: "100%",
  },
  bottomBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: "#eee",
    backgroundColor: "#fff",
  },
  bottomNavItem: {
    alignItems: "center",
  },
  bottomIcon: {
    width: 24,
    height: 24,
  },
  bottomNavText: {
    fontSize: 12,
    color: "#000",
    marginTop: 4,
  },
});
