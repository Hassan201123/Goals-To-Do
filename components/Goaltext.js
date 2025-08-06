import { StyleSheet, View, Text, Pressable } from "react-native";

function GoalText(props) {
  return (
    <Pressable
      android_ripple={{ color: "#7e0aac" }}
      onPress={() => props.onDeleteItem(props.id)}
      style={({ pressed }) => pressed && styles.pressedItem}
    >
      <View style={styles.listItem}>
        <Text style={styles.textItem}>{props.text}</Text>
      </View>
    </Pressable>
  );
}
export default GoalText;

const styles = StyleSheet.create({
  listItem: {
    margin: 8,
    padding: 8,
    borderRadius: 9,
    backgroundColor: "#6D4FFF",
  },
  textItem: {
    color: "white",
  },
  pressedItem: {
    opacity: 0.5,
  },
});
