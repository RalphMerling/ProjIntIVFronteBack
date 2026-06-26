import { SafeAreaProvider } from "react-native-safe-area-context";
import Routes from "./app/routes";
import { AuthProvider } from "./app/context/authContext";

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <Routes />
      </AuthProvider>
    </SafeAreaProvider>
  );
}
