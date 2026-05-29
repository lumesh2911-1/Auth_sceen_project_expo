import { StatusBar } from "react-native";
import Login from "./(auth)/login";

export default function Index() {
  return (
    <>
      <StatusBar barStyle="dark-content" />
      <Login />
    </>
  );
}
