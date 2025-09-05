import { Trash2 } from "lucide-react-native";
import React, { useRef, useState } from "react";
import {
    Alert,
    Dimensions,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    useColorScheme,
    View,
} from "react-native";
import { Colors } from "../constants/Colors";
import { useScheduleData } from "../hooks/useScheduleData";
import { ClassItem } from "../types";

const DAYS = [
  "MONDAY",
  "TUESDAY",
  "WEDNESDAY",
  "THURSDAY",
  "FRIDAY",
  "SATURDAY",
  "SUNDAY",
];
const { width } = Dimensions.get("window");

export default function EditScreen() {
  // --- State from old Settings Screen ---
  const {
    schedule,
    subjects,
    semester,
    section,
    updateSchedule,
    updateSubjects,
    updateSemester,
    updateSection,
  } = useScheduleData();

  const [currentSemester, setCurrentSemester] = useState(semester);
  const [currentSection, setCurrentSection] = useState(section);
  const [currentSubjects, setCurrentSubjects] = useState(subjects);
  const [newSubjectCode, setNewSubjectCode] = useState("");
  const [newSubjectName, setNewSubjectName] = useState("");

  // --- State from old Edit Schedule Screen ---
  const [isModalVisible, setModalVisible] = useState(false);
  const [selectedDay, setSelectedDay] = useState(DAYS[0]);
  const [editingClass, setEditingClass] = useState<ClassItem | null>(null);
  const [classIndex, setClassIndex] = useState<number | null>(null);

  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];
  const styles = createStyles(colors);
  const carouselRef = useRef<any>(null);

  // --- Logic from old Settings Screen ---
  const handleSaveChanges = () => {
    updateSemester(currentSemester);
    updateSection(currentSection);
    updateSubjects(currentSubjects);
    Alert.alert("Success", "Your settings have been saved!");
  };

  const handleAddSubject = () => {
    if (newSubjectCode.trim() && newSubjectName.trim()) {
      const updatedSubjects = {
        ...currentSubjects,
        [newSubjectCode.toUpperCase()]: newSubjectName,
      };
      setCurrentSubjects(updatedSubjects);
      setNewSubjectCode("");
      setNewSubjectName("");
    } else {
      Alert.alert("Error", "Please enter both a subject code and name.");
    }
  };

  const handleRemoveSubject = (code: string) => {
    const updatedSubjects = { ...currentSubjects };
    delete updatedSubjects[code];
    setCurrentSubjects(updatedSubjects);
  };

  // --- Logic from old Edit Schedule Screen ---
  const openModal = (item?: ClassItem, index?: number) => {
    setEditingClass(item ? { ...item } : { time: "", subject: "", room: "" });
    setClassIndex(index ?? null);
    setModalVisible(true);
  };

  const handleSaveClass = () => {
    if (!editingClass || !editingClass.time || !editingClass.subject) {
      Alert.alert("Error", "Please fill in Time and Subject.");
      return;
    }

    const newSchedule = { ...schedule };
    const dayClasses = [...(newSchedule[selectedDay] || [])];

    if (classIndex !== null) {
      dayClasses[classIndex] = editingClass;
    } else {
      dayClasses.push(editingClass);
    }

    newSchedule[selectedDay] = dayClasses.sort((a, b) =>
      a.time.localeCompare(b.time)
    );
    updateSchedule(newSchedule);
    setModalVisible(false);
  };

  const handleDeleteClass = () => {
    if (classIndex !== null) {
      const newSchedule = { ...schedule };
      const dayClasses = [...(newSchedule[selectedDay] || [])];
      dayClasses.splice(classIndex, 1);
      newSchedule[selectedDay] = dayClasses;
      updateSchedule(newSchedule);
      setModalVisible(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* General Info Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>General Information</Text>
        <Text style={styles.label}>Semester</Text>
        <TextInput
          style={styles.input}
          value={currentSemester}
          onChangeText={setCurrentSemester}
        />
        <Text style={styles.label}>Section</Text>
        <TextInput
          style={styles.input}
          value={currentSection}
          onChangeText={setCurrentSection}
        />
      </View>

      {/* Manage Subjects Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Manage Subjects</Text>
        {Object.entries(currentSubjects).map(([code, name]) => (
          <View key={code} style={styles.subjectRow}>
            <Text style={styles.subjectText}>
              {code}: {name}
            </Text>
            <TouchableOpacity onPress={() => handleRemoveSubject(code)}>
              <Trash2 color="red" size={22} />
            </TouchableOpacity>
          </View>
        ))}
        <View style={styles.addSubjectContainer}>
          <TextInput
            style={[styles.input, { flex: 1, marginRight: 10 }]}
            placeholder="Code"
            value={newSubjectCode}
            onChangeText={setNewSubjectCode}
          />
          <TextInput
            style={[styles.input, { flex: 2 }]}
            placeholder="Full Subject Name"
            value={newSubjectName}
            onChangeText={setNewSubjectName}
          />
        </View>
        <TouchableOpacity style={styles.addButton} onPress={handleAddSubject}>
          <Text style={styles.addButtonText}>Add Subject</Text>
        </TouchableOpacity>
      </View>

      {/* Save General Info Button */}
      <TouchableOpacity style={styles.saveButton} onPress={handleSaveChanges}>
        <Text style={styles.saveButtonText}>Save General Info & Subjects</Text>
      </TouchableOpacity>

      {/* Edit Daily Schedule Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Edit Daily Schedule</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.dayTabsContainer}
        >
          {DAYS.map((item) => (
            <TouchableOpacity key={item} onPress={() => setSelectedDay(item)}>
              <View
                style={[
                  styles.dayTab,
                  selectedDay === item && styles.activeDayTab,
                ]}
              >
                <Text
                  style={[
                    styles.dayTabText,
                    selectedDay === item && styles.activeDayTabText,
                  ]}
                >
                  {item.slice(0, 3)}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
        <View style={styles.scheduleList}>
          {(schedule[selectedDay] || []).map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.classItem}
              onPress={() => openModal(item, index)}
            >
              <Text style={styles.classTime}>{item.time}</Text>
              <Text style={styles.classSubject}>
                {item.subject} ({item.room})
              </Text>
              {item.type === "lab" && (
                <Text style={styles.labIndicator}>Lab</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>
        <TouchableOpacity style={styles.addButton} onPress={() => openModal()}>
          <Text style={styles.addButtonText}>
            Add Class to {selectedDay.slice(0, 3)}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Edit/Add Class Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={isModalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              {classIndex !== null ? "Edit Class" : "Add Class"}
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Time (e.g., 2:00PM - 3:00PM)"
              value={editingClass?.time}
              onChangeText={(text) =>
                setEditingClass((prev) =>
                  prev ? { ...prev, time: text } : null
                )
              }
            />
            <TextInput
              style={styles.input}
              placeholder="Subject Code (e.g., PRPWA)"
              value={editingClass?.subject}
              onChangeText={(text) =>
                setEditingClass((prev) =>
                  prev ? { ...prev, subject: text.toUpperCase() } : null
                )
              }
            />
            <TextInput
              style={styles.input}
              placeholder="Room No (e.g., E-306)"
              value={editingClass?.room}
              onChangeText={(text) =>
                setEditingClass((prev) =>
                  prev ? { ...prev, room: text } : null
                )
              }
            />
            <View style={styles.labToggle}>
              <Text style={styles.label}>Is this a lab?</Text>
              <TouchableOpacity
                onPress={() =>
                  setEditingClass((prev) =>
                    prev
                      ? {
                          ...prev,
                          type: prev.type === "lab" ? undefined : "lab",
                        }
                      : null
                  )
                }
              >
                <Text
                  style={
                    editingClass?.type === "lab"
                      ? styles.toggleOn
                      : styles.toggleOff
                  }
                >
                  {editingClass?.type === "lab" ? "YES" : "NO"}
                </Text>
              </TouchableOpacity>
            </View>
            <View style={styles.modalButtons}>
              {classIndex !== null && (
                <TouchableOpacity
                  style={[styles.button, styles.deleteButton]}
                  onPress={handleDeleteClass}
                >
                  <Text style={styles.buttonText}>Delete</Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity
                style={[styles.button, styles.cancelButton]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.button, styles.saveButtonModal]}
                onPress={handleSaveClass}
              >
                <Text style={styles.buttonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const createStyles = (colors: any) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background, padding: 20 },
    title: {
      fontSize: 32,
      fontWeight: "bold",
      color: colors.text,
      marginBottom: 20,
    },
    section: {
      marginBottom: 20,
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 15,
      borderWidth: 1,
      borderColor: colors.cardBorder,
    },
    sectionTitle: {
      fontSize: 22,
      fontWeight: "600",
      color: colors.text,
      marginBottom: 15,
      borderBottomWidth: 1,
      borderBottomColor: colors.cardBorder,
      paddingBottom: 5,
    },
    label: { fontSize: 16, color: colors.secondaryText, marginBottom: 5 },
    input: {
      backgroundColor: colors.background,
      color: colors.text,
      padding: 12,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: colors.cardBorder,
      fontSize: 16,
      marginBottom: 10,
    },
    subjectRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingVertical: 10,
    },
    subjectText: { fontSize: 16, color: colors.text, flex: 1 },
    removeText: { color: "red", fontSize: 14 },
    addSubjectContainer: { flexDirection: "row", marginTop: 10 },
    addButton: {
      backgroundColor: colors.primary,
      padding: 12,
      borderRadius: 8,
      alignItems: "center",
      marginTop: 10,
    },
    addButtonText: { color: "#fff", fontWeight: "bold" },
    saveButton: {
      backgroundColor: "green",
      padding: 15,
      borderRadius: 10,
      alignItems: "center",
      marginVertical: 20,
    },
    saveButtonText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
    // Styles from Edit Schedule Screen
    dayTabsContainer: {
      flexDirection: "row",
      marginBottom: 10,
      marginHorizontal: -10, // helps tabs reach the edge
    },
    dayTab: {
      paddingVertical: 10,
      paddingHorizontal: 16,
      marginHorizontal: 5,
      borderRadius: 8,
      alignItems: "center",
      backgroundColor: "#111", // fallback color
    },
    activeDayTab: {
      backgroundColor: colors.primary,
    },
    dayTabText: {
      color: colors.secondaryText,
      fontWeight: "bold",
      fontSize: 16,
    },
    activeDayTabText: {
      color: "#fff",
    },
    scheduleList: { paddingTop: 20 },
    classItem: {
      backgroundColor: colors.background,
      padding: 15,
      borderRadius: 8,
      marginBottom: 10,
      borderWidth: 1,
      borderColor: colors.cardBorder,
    },
    classTime: { color: colors.secondaryText, fontSize: 14 },
    classSubject: {
      color: colors.text,
      fontSize: 18,
      fontWeight: "bold",
      marginTop: 5,
    },
    labIndicator: { color: colors.primary, fontStyle: "italic", marginTop: 5 },
    modalContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "rgba(0,0,0,0.5)",
    },
    modalContent: {
      backgroundColor: colors.card,
      padding: 20,
      borderRadius: 10,
      width: "90%",
    },
    modalTitle: {
      fontSize: 22,
      fontWeight: "bold",
      color: colors.text,
      marginBottom: 20,
    },
    modalButtons: {
      flexDirection: "row",
      justifyContent: "flex-end",
      marginTop: 20,
    },
    button: {
      paddingVertical: 10,
      paddingHorizontal: 20,
      borderRadius: 8,
      marginLeft: 10,
    },
    saveButtonModal: { backgroundColor: "green" },
    cancelButton: { backgroundColor: "gray" },
    deleteButton: { backgroundColor: "red" },
    buttonText: { color: "#fff", fontWeight: "bold" },
    labToggle: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingVertical: 10,
    },
    toggleOn: { color: "green", fontWeight: "bold", fontSize: 16 },
    toggleOff: { color: "red", fontWeight: "bold", fontSize: 16 },
  });
