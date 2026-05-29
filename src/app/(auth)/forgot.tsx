import { Feather, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Link } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Forgot() {
  const [selectedMethod, setSelectedMethod] = useState("2fa");

  const methods = [
    {
      id: "email",
      title: "Email Address",
      description: "Send via email address securely.",
      icon: <Feather name="mail" size={24} color="#6B7280" />,
    },
    {
      id: "2fa",
      title: "2 Factor Authentication",
      description: "Send via 2FA securely.",
      icon: (
        <MaterialCommunityIcons
          name="shield-key-outline"
          size={24}
          color="#8CD211"
        />
      ),
    },
    {
      id: "google",
      title: "Google Authenticator",
      description: "Send via authenticator securely.",
      icon: <Ionicons name="lock-closed-outline" size={24} color="#6B7280" />,
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Back Button */}
      <TouchableOpacity style={styles.backButton}>
        <Link href={"/login"}>
          <Feather name="chevron-left" size={30} color="#222" />
        </Link>
      </TouchableOpacity>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Forgot Password</Text>
        <Text style={styles.subtitle}>
          Select which methods you'd like to reset.
        </Text>
      </View>

      {/* Options */}
      <View style={styles.optionsContainer}>
        {methods.map((item) => {
          const isSelected = selectedMethod === item.id;

          return (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.8}
              onPress={() => setSelectedMethod(item.id)}
              style={[styles.optionCard, isSelected && styles.selectedCard]}
            >
              <View
                style={[
                  styles.iconContainer,
                  isSelected && styles.selectedIconContainer,
                ]}
              >
                {item.icon}
              </View>

              <View style={styles.textContainer}>
                <Text style={styles.optionTitle}>{item.title}</Text>
                <Text style={styles.optionDescription}>{item.description}</Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Button */}
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Reset Password</Text>

        <Feather
          name="arrow-right"
          size={22}
          color="#fff"
          style={{ marginLeft: 10 }}
        />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const PRIMARY = "#8CD211";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 24,
  },

  backButton: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: "#F1F1F1",
    justifyContent: "center",
    alignItems: "center",
  },

  header: {
    marginTop: 30,
    marginBottom: 35,
  },

  title: {
    fontSize: 40,
    fontWeight: "700",
    color: "#222",
  },

  subtitle: {
    marginTop: 5,
    fontSize: 18,
    color: "#757575",
    lineHeight: 26,
  },

  optionsContainer: {
    gap: 18,
  },

  optionCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 28,
    padding: 18,
    minHeight: 110,
  },

  selectedCard: {
    borderWidth: 2,
    borderColor: PRIMARY,
  },

  iconContainer: {
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: "#F5F5F5",
    justifyContent: "center",
    alignItems: "center",
  },

  selectedIconContainer: {
    backgroundColor: "#EAF8CF",
  },

  textContainer: {
    flex: 1,
    marginLeft: 18,
  },

  optionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#222",
    marginBottom: 6,
  },

  optionDescription: {
    fontSize: 16,
    color: "#6B7280",
  },

  button: {
    height: 60,
    borderRadius: 24,
    backgroundColor: PRIMARY,
    marginTop: 40,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
  },
});
