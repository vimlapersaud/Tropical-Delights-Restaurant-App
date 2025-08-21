import React, { useState, useEffect } from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from "expo-image-picker";
import NavBar from "../components/NavBar";

const NOTIFICATIONS = ["Order statuses", "Password changes", "Special offers", "Newsletter"];

export default function ProfileScreen({ navigation }) {
  const [profile, setProfile] = useState(null);

  // Load profile from storage
  useEffect(() => {
    AsyncStorage.getItem("user").then((saved) => {
      if (saved) setProfile(JSON.parse(saved));
    });
  }, []);

  // Pick image from gallery
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({ quality: 0.5 });
    if (!result.canceled) {
      setProfile({ ...profile, avatar: result.assets[0].uri });
    }
  };

  const saveProfile = async () => {
    await AsyncStorage.setItem("user", JSON.stringify(profile));
    Alert.alert("Profile saved!");
  };

  const logout = async () => {
    await AsyncStorage.clear();
    navigation.replace("OnboardingLogin");
  };

  if (!profile) return null;

  return (
    <SafeAreaView style={styles.container}>
      <NavBar navigation={navigation} title="Profile" showBack />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.heading}>Personal Information</Text>

        {/* Avatar */}
        <View style={styles.avatarRow}>
          <Image
            source={
              profile.avatar ? { uri: profile.avatar } : require("../assets/profile.png")
            }
            style={styles.avatar}
          />
          <View>
            <TouchableOpacity style={styles.buttonLight} onPress={pickImage}>
              <Text>Change</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.buttonLight}
              onPress={() => setProfile({ ...profile, avatar: null })}
            >
              <Text>Remove</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Profile Inputs */}
        <TextInput
          style={styles.input}
          placeholder="First Name"
          value={profile.firstName}
          onChangeText={(v) => setProfile({ ...profile, firstName: v })}
        />
        <TextInput
          style={styles.input}
          placeholder="Last Name"
          value={profile.lastName}
          onChangeText={(v) => setProfile({ ...profile, lastName: v })}
        />
        <TextInput
          style={styles.input}
          placeholder="Email"
          keyboardType="email-address"
          value={profile.email}
          onChangeText={(v) => setProfile({ ...profile, email: v })}
        />
        <TextInput
          style={styles.input}
          placeholder="Phone Number"
          keyboardType="phone-pad"
          value={profile.phone}
          onChangeText={(v) => setProfile({ ...profile, phone: v })}
        />

        {/* Notifications */}
        <Text style={styles.heading}>Email Notifications</Text>
        {NOTIFICATIONS.map((item) => (
          <View key={item} style={styles.checkRow}>
            <TouchableOpacity
              style={styles.checkbox}
              onPress={() =>
                setProfile({
                  ...profile,
                  notifications: {
                    ...profile.notifications,
                    [item]: !profile.notifications?.[item],
                  },
                })
              }
            >
              {profile.notifications?.[item] && <View style={styles.checked} />}
            </TouchableOpacity>
            <Text>{item}</Text>
          </View>
        ))}

        {/* Buttons */}
        <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
          <Text style={styles.logoutText}>Log out</Text>
        </TouchableOpacity>

        <View style={styles.actionRow}>
          <TouchableOpacity
            style={[styles.actionBtn, styles.discard]}
            onPress={() => AsyncStorage.getItem("user").then((saved) => setProfile(JSON.parse(saved)))}
          >
            <Text>Discard</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionBtn, styles.save]} onPress={saveProfile}>
            <Text style={styles.saveText}>Save</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20 },
  heading: { fontSize: 20, fontWeight: "bold", marginTop: 20, color: "#5a352c" },
  avatarRow: { flexDirection: "row", alignItems: "center", marginTop: 15 },
  avatar: { width: 80, height: 80, borderRadius: 40, marginRight: 20 },
  buttonLight: {
    backgroundColor: "#fee9d6",
    padding: 8,
    borderRadius: 6,
    marginBottom: 8,
    alignItems: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#fee9d6",
    borderRadius: 6,
    padding: 12,
    marginTop: 10,
  },
  checkRow: { flexDirection: "row", alignItems: "center", marginTop: 12 },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 1,
    borderColor: "#5a352c",
    marginRight: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  checked: { width: 14, height: 14, backgroundColor: "#5a352c" },
  logoutBtn: {
    backgroundColor: "#cf7d5a",
    padding: 14,
    borderRadius: 6,
    alignItems: "center",
    marginTop: 30,
  },
  logoutText: { color: "#fff", fontWeight: "bold" },
  actionRow: { flexDirection: "row", marginTop: 20, justifyContent: "space-between" },
  actionBtn: { flex: 0.48, padding: 14, borderRadius: 6, alignItems: "center" },
  discard: { backgroundColor: "#fee9d6" },
  save: { backgroundColor: "#cf7d5a" },
  saveText: { color: "#fff", fontWeight: "bold" },
});
