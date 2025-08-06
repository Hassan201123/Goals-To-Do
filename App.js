import { useState } from "react";
import { StyleSheet, View, FlatList, Button } from "react-native";
import { StatusBar } from "expo-status-bar";
import GoalText from "./components/Goaltext";
import GoalInput from "./components/Goalinput";
export default function App() {
  const [modalIsVisible, setModalIsVisible] = useState(false);
  const [addGoal, setAddGoal] = useState([]);

  function startAddGoalHandler() {
    setModalIsVisible(true);
  }

  function endAddGoalHandler() {
    setModalIsVisible(false);
  }

  function addGoalHandler(enteredGoalText) {
    setAddGoal((currentAddGoal) => [
      ...currentAddGoal,
      { text: enteredGoalText, id: Math.random().toString() },
    ]);
    endAddGoalHandler();
  }
  function deleteGoalHandler(id) {
    setAddGoal((currentAddGoal) => {
      return currentAddGoal.filter((goal) => goal.id !== id);
    });
  }

  return (
    <>
      <StatusBar style="light" />
      <View style={styles.appcontainer}>
        <Button
          title="Add New Goal"
          color="#BF8FF7"
          onPress={startAddGoalHandler}
        />
        <GoalInput
          visible={modalIsVisible}
          onAddGoal={addGoalHandler}
          onCancel={endAddGoalHandler}
        />
        <View style={styles.goalsdcontainer}>
          <FlatList
            data={addGoal}
            renderItem={(itemData) => {
              return (
                <GoalText
                  text={itemData.item.text}
                  id={itemData.item.id}
                  onDeleteItem={deleteGoalHandler}
                />
              );
            }}
            keyExtractor={(item, index) => {
              return item.id;
            }}
          />
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  appcontainer: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 15,
  },

  goalsdcontainer: {
    flex: 6,
  },
});
