import { AntDesign, Feather, FontAwesome, Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import logo from "@/assets/images/logo/logo.png";
import { Link } from "expo-router";

export default function Login() {
  const [email, setEmail] = useState("elementary221b@gmail.co");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Image source={logo} style={styles.logo} resizeMode="contain" />

        <Text style={styles.title}>Sign In</Text>

        <Text style={styles.subtitle}>
          Let's experience the joy of telecare AI.
        </Text>
      </View>

      {/* Form */}
      <View style={styles.form}>
        <Text style={styles.label}>Email Address</Text>

        <View style={[styles.inputContainer, styles.activeInput]}>
          <Feather name="mail" size={22} color="#222" />

          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="Enter email"
            style={styles.input}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <Text style={[styles.label, { marginTop: 20 }]}>Password</Text>

        <View style={styles.inputContainer}>
          <Feather name="lock" size={22} color="#222" />

          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Enter your password..."
            secureTextEntry={!showPassword}
            style={styles.input}
          />

          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Ionicons
              name={showPassword ? "eye-outline" : "eye-off-outline"}
              size={22}
              color="#BDBDBD"
            />
          </TouchableOpacity>
        </View>

        {/* Sign In Button */}
        <TouchableOpacity style={styles.signInBtn}>
          <Text style={styles.signInText}>Sign In</Text>

          <Feather
            name="arrow-right"
            size={22}
            color="#fff"
            style={{ marginLeft: 10 }}
          />
        </TouchableOpacity>

        {/* Social Login */}
        <View style={styles.socialContainer}>
          <TouchableOpacity style={styles.socialBtn}>
            <FontAwesome name="facebook" size={28} color="#222" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.socialBtn}>
            <AntDesign name="google" size={26} color="#222" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.socialBtn}>
            <Feather name="instagram" size={26} color="#222" />
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Link style={styles.footerText} href={"/signup"}>
            Don't have an account? <Text style={styles.link}>Sign Up.</Text>
          </Link>

          <Link href={"/forgot"}>
            <Text style={styles.link}>Forgot your password?</Text>
          </Link>
        </View>
      </View>
    </SafeAreaView>
  );
}

const PRIMARY = "#8AD40E";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F8F8",
    paddingHorizontal: 24,
  },

  header: {
    alignItems: "center",
  },

  logo: {
    width: 120,
    height: 120,
  },

  title: {
    fontSize: 40,
    fontWeight: "700",
    color: "#222",
  },

  subtitle: {
    marginTop: 12,
    fontSize: 17,
    color: "#6B6B6B",
    textAlign: "center",
  },

  form: {
    marginTop: 50,
  },

  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#222",
    marginBottom: 12,
  },

  inputContainer: {
    height: 60,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
  },

  activeInput: {
    borderWidth: 2,
    borderColor: "#B8E86A",
  },

  input: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: "#222",
  },

  signInBtn: {
    marginTop: 35,
    height: 60,
    borderRadius: 22,
    backgroundColor: PRIMARY,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  signInText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
  },

  socialContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 45,
    gap: 16,
  },

  socialBtn: {
    width: 60,
    height: 60,
    borderRadius: 20,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#DCDCDC",
    justifyContent: "center",
    alignItems: "center",
  },

  footer: {
    marginTop: 40,
    alignItems: "center",
    gap: 12,
  },

  footerText: {
    fontSize: 16,
    color: "#333",
  },

  link: {
    color: PRIMARY,
    fontWeight: "600",
    textDecorationLine: "underline",
  },
});
