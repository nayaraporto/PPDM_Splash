import {StyleSheet, Text, View } from "react-native";

export default function Home() {

  const nome = "Nayara";

  return (
    <View style = {styles.container}>
      <Text style = {styles.text}>Olá, {nome}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize:28
  }
});
