import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Button,
} from "react-native";
import { Platform } from "react-native";
import DatePicker from "react-native-date-picker";
import DateTimePicker from "@react-native-community/datetimepicker";

const App = () => {
  const [input, setInput] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [datePickerOpenFor, setDatePickerOpenFor] = useState(null);

  const addTask = () => {
    if (!input.trim()) return;
    if (editingId !== null) return;
    const newTask = {
      id: Date.now().toString() + Math.random().toString(36).slice(2, 8),
      title: input,
      date: null,
    };
    setTasks((t) => [...t, newTask]);
    setInput("");
  };

  const startEdit = (task) => {
    setEditingId(task.id);
    setInput(task.title);
    setDatePickerOpenFor(null);
  };

  const saveEdit = () => {
    if (editingId === null) return;
    setTasks((prev) =>
      prev.map((t) => (t.id === editingId ? { ...t, title: input } : t))
    );
    setEditingId(null);
    setInput("");
    setDatePickerOpenFor(null);
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const openDatePicker = (taskId) => {
    setDatePickerOpenFor(taskId);
  };

  const handleConfirmDate = (date) => {
    if (!datePickerOpenFor) return;
    setTasks((prev) =>
      prev.map((t) => (t.id === datePickerOpenFor ? { ...t, date } : t))
    );
    setDatePickerOpenFor(null);
  };

  const handleCancelDate = () => {
    setDatePickerOpenFor(null);
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Enter task title"
        value={input}
        onChangeText={setInput}
        style={styles.input}
      />
      <View style={styles.buttonsRow}>
        <Button title="Add Task" onPress={addTask} />
        {editingId !== null && <Button title="Save" onPress={saveEdit} />}
      </View>

      <View style={styles.list}>
        {tasks.map((task) => (
          <View key={task.id} style={styles.taskItem}>
            <Text style={styles.taskTitle}>{task.title}</Text>
            <TouchableOpacity onPress={() => openDatePicker(task.id)}>
              <Text>{task.date ? task.date.toLocaleString() : "No Due Date"}</Text>
            </TouchableOpacity>
            <View style={styles.actionRow}>
              <TouchableOpacity onPress={() => startEdit(task)}>
                <Text style={styles.action}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => deleteTask(task.id)}>
                <Text style={styles.action}>Delete</Text>
              </TouchableOpacity>
            </View>
            {datePickerOpenFor === task.id && (
              Platform.OS === "android" ? (
                <DateTimePicker
                  testID="date-picker"
                  value={task.date || new Date()}
                  mode="date"
                  display="default"
                  onChange={(event, d) => {
                    if (d) handleConfirmDate(d);
                    else handleCancelDate();
                  }}
                />
              ) : (
                <DatePicker
                  testID="date-picker"
                  open={true}
                  modal={true}
                  mode="datetime"
                  date={task.date || new Date()}
                  onConfirm={(d) => handleConfirmDate(d)}
                  onCancel={handleCancelDate}
                />
              )
            )}
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    justifyContent: "center",
    alignItems: "stretch",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    borderRadius: 4,
    marginBottom: 8,
  },
  buttonsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
    justifyContent: "center",
  },
  list: {
    marginTop: 8,
  },
  taskItem: {
    padding: 12,
    borderWidth: 1,
    borderColor: "lightgray",
    borderRadius: 5,
    marginBottom: 8,
  },
  taskTitle: {
    fontSize: 16,
    marginBottom: 6,
  },
  actionRow: {
    flexDirection: "row",
    marginTop: 8,
  },
  action: {
    marginRight: 12,
    color: "blue",
  },
});

export default App;
