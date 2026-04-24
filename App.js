import { StatusBar } from "expo-status-bar";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

const API_KEY = "82364ee9a4a917a96a75be07ab05a558";
const STORAGE_KEY = "weather_cache";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [savedData, setSavedData] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadSavedData();
  }, []);

  async function loadSavedData() {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);
      if (data) {
        setSavedData(JSON.parse(data));
      }
    } catch (e) {
      console.log("Error loading saved data", e);
    }
  }

  async function saveData(cityName, weatherData) {
    const updatedData = {
      ...savedData,
      [cityName.toLowerCase()]: weatherData,
    };

    setSavedData(updatedData);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedData));
  }

  async function searchWeather() {
    const cityName = city.trim().toLowerCase();

    if (!cityName) {
      setError("Please enter city name.");
      setWeather(null);
      return;
    }

    setError("");
    setLoading(true);

    if (savedData[cityName]) {
      setWeather(savedData[cityName]);
    }

    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`;

      const response = await fetch(url);
      const data = await response.json();

      console.log("STATUS:", response.status);
      console.log("DATA:", data);

      if (response.status === 404) {
        setError("City not found.");
        setWeather(null);
        return;
      }

      if (response.status === 401) {
        setError("Invalid API key or API key not active yet.");
        setWeather(null);
        return;
      }

      if (!response.ok) {
        setError("Could not load weather data.");
        setWeather(null);
        return;
      }

      const weatherData = {
        city: data.name,
        country: data.sys.country,
        station: data.name,
        temperature: Math.round(data.main.temp),
        condition: data.weather[0].description,
        icon: data.weather[0].icon,
      };

      setWeather(weatherData);
      await saveData(cityName, weatherData);
    } catch (e) {
      setError("Network error. Please try again.");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />

      <View style={styles.container}>
        <Text style={styles.instructions}>
          Enter city name and press search button
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Enter city name..."
          value={city}
          onChangeText={setCity}
        />

        <Pressable style={styles.button} onPress={searchWeather}>
          <Text style={styles.buttonText}>SEARCH</Text>
        </Pressable>

        {loading && <ActivityIndicator size="large" color="#1e90ff" />}

        {error ? <Text style={styles.error}>{error}</Text> : null}

        {weather && (
          <View style={styles.card}>
            <Text style={styles.city}>
              {weather.city} {weather.country}
            </Text>

            <Text style={styles.station}>{weather.station}</Text>

            <Text style={styles.temp}>{weather.temperature}°C</Text>

            <Image
              style={styles.icon}
              source={{
                uri: `https://openweathermap.org/img/w/${weather.icon}.png`,
              }}
            />

            <Text style={styles.condition}>{weather.condition}</Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f8ecd8",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  instructions: {
    fontSize: 14,
    marginBottom: 10,
    color: "#222",
    textAlign: "center",
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    marginBottom: 10,
    borderRadius: 4,
  },
  button: {
    backgroundColor: "#1e90ff",
    padding: 12,
    alignItems: "center",
    borderRadius: 4,
    marginBottom: 18,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  error: {
    color: "red",
    textAlign: "center",
    marginBottom: 12,
  },
  card: {
    borderWidth: 2,
    borderColor: "#444",
    backgroundColor: "#f8fff8",
    padding: 20,
    alignItems: "center",
  },
  city: {
    fontSize: 20,
    fontWeight: "bold",
  },
  station: {
    fontSize: 14,
    marginTop: 4,
  },
  temp: {
    fontSize: 36,
    fontWeight: "bold",
    marginTop: 10,
  },
  icon: {
    width: 70,
    height: 70,
  },
  condition: {
    fontSize: 16,
    textTransform: "capitalize",
  },
});