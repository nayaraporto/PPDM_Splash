import { router } from "expo-router";
import { useEffect } from "react";
import { Image, StyleSheet, View } from "react-native";

export default function Splash() {

    useEffect(() => {
        setTimeout(() => {
            router.replace("/(tabs)");
        }, 5000);
    }, []);

    return (
        <View style={styles.container}>
            <Image
              source={require("../assets/images/jovi.gif")}
              style={styles.image}
              resizeMode="cover"
              />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },

    image: {
        width: "100%",
        height:"100%",
    }
})