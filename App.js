import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "eat-n-split-friends";

const initialFriends = [
  {
    id: 118836,
    name: "Clark",
    image: "https://i.pravatar.cc/48?u=118836",
    balance: -7,
  },
  {
    id: 933372,
    name: "Sarah",
    image: "https://i.pravatar.cc/48?u=933372",
    balance: 20,
  },
  {
    id: 499476,
    name: "Anthony",
    image: "https://i.pravatar.cc/48?u=499476",
    balance: 0,
  },
];

export default function App() {
  const [friends, setFriends] = useState([]);
  const [isAddFriendOpen, setIsAddFriendOpen] = useState(false);
  const [selectedFriendId, setSelectedFriendId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadFriends = async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved) {
          setFriends(JSON.parse(saved));
        } else {
          setFriends(initialFriends);
          await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(initialFriends));
        }
      } catch (error) {
        setFriends(initialFriends);
      } finally {
        setIsLoading(false);
      }
    };

    loadFriends();
  }, []);

  useEffect(() => {
    if (isLoading) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(friends));
  }, [friends, isLoading]);

  const selectedFriend = useMemo(
    () => friends.find((friend) => friend.id === selectedFriendId) ?? null,
    [friends, selectedFriendId]
  );

  const handleAddFriend = (newFriend) => {
    setFriends((prev) => [...prev, newFriend]);
    setIsAddFriendOpen(false);
  };

  const handleSelectFriend = (friendId) => {
    setSelectedFriendId((currentId) => (currentId === friendId ? null : friendId));
    setIsAddFriendOpen(false);
  };

  const handleSplitBill = (friendId, yourExpense, friendExpense, payer) => {
    setFriends((prev) =>
      prev.map((friend) => {
        if (friend.id !== friendId) return friend;

        const newBalance =
          payer === "you"
            ? friend.balance + friendExpense
            : friend.balance - yourExpense;

        return { ...friend, balance: newBalance };
      })
    );
    setSelectedFriendId(null);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.heading}>Eat-n-Split</Text>
        <Text style={styles.subHeading}>Track balances after splitting meals</Text>

        <View style={styles.card}>
          <TouchableOpacity
            style={styles.button}
            onPress={() => {
              setIsAddFriendOpen((prev) => !prev);
              setSelectedFriendId(null);
            }}
          >
            <Text style={styles.buttonText}>{isAddFriendOpen ? "Close" : "Add Friend"}</Text>
          </TouchableOpacity>

          {isAddFriendOpen ? <AddFriendForm onAddFriend={handleAddFriend} /> : null}
        </View>

        <FriendList
          friends={friends}
          selectedFriendId={selectedFriendId}
          onSelectFriend={handleSelectFriend}
        />

        {selectedFriend ? (
          <SplitBillForm friend={selectedFriend} onSplitBill={handleSplitBill} />
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

function FriendList({ friends, selectedFriendId, onSelectFriend }) {
  if (!friends.length) {
    return (
      <View style={styles.card}>
        <Text style={styles.emptyText}>No friends yet. Add your first friend.</Text>
      </View>
    );
  }

  return (
    <View style={styles.card}>
      {friends.map((friend) => (
        <FriendItem
          key={friend.id}
          friend={friend}
          isSelected={selectedFriendId === friend.id}
          onSelectFriend={onSelectFriend}
        />
      ))}
    </View>
  );
}

function FriendItem({ friend, isSelected, onSelectFriend }) {
  const messageStyle = friend.balance < 0 ? styles.negativeText : friend.balance > 0 ? styles.positiveText : styles.evenText;

  let message = `You and ${friend.name} are even`;
  if (friend.balance < 0) message = `You owe ${friend.name} $${Math.abs(friend.balance)}`;
  if (friend.balance > 0) message = `${friend.name} owes you $${friend.balance}`;

  return (
    <View style={styles.friendRow}>
      <Image source={{ uri: friend.image }} style={styles.avatar} />
      <View style={styles.friendInfo}>
        <Text style={styles.friendName}>{friend.name}</Text>
        <Text style={messageStyle}>{message}</Text>
      </View>
      <TouchableOpacity style={styles.buttonSmall} onPress={() => onSelectFriend(friend.id)}>
        <Text style={styles.buttonText}>{isSelected ? "Close" : "Select"}</Text>
      </TouchableOpacity>
    </View>
  );
}

function AddFriendForm({ onAddFriend }) {
  const [name, setName] = useState("");
  const [image, setImage] = useState("");

  const handleSubmit = () => {
    if (!name.trim()) {
      Alert.alert("Missing Name", "Please enter your friend's name.");
      return;
    }

    const id = Date.now();
    const imageUrl = image.trim() || `https://i.pravatar.cc/48?u=${id}`;

    onAddFriend({
      id,
      name: name.trim(),
      image: imageUrl,
      balance: 0,
    });

    setName("");
    setImage("");
  };

  return (
    <View style={styles.form}>
      <Text style={styles.formTitle}>Add a new friend</Text>
      <TextInput
        style={styles.input}
        placeholder="Friend name"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Image URL (optional)"
        value={image}
        onChangeText={setImage}
        autoCapitalize="none"
      />
      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Add Friend</Text>
      </TouchableOpacity>
    </View>
  );
}

function SplitBillForm({ friend, onSplitBill }) {
  const [billValue, setBillValue] = useState("");
  const [yourExpense, setYourExpense] = useState("");
  const [payer, setPayer] = useState("you");

  const parsedBill = Number(billValue) || 0;
  const parsedYourExpense = Number(yourExpense) || 0;
  const friendExpense = Math.max(parsedBill - parsedYourExpense, 0);

  const handleSubmit = () => {
    if (!parsedBill || parsedBill <= 0) {
      Alert.alert("Invalid Bill", "Please enter a valid bill value.");
      return;
    }

    if (parsedYourExpense < 0 || parsedYourExpense > parsedBill) {
      Alert.alert("Invalid Expense", "Your expense must be between 0 and bill value.");
      return;
    }

    onSplitBill(friend.id, parsedYourExpense, friendExpense, payer);

    setBillValue("");
    setYourExpense("");
    setPayer("you");
  };

  return (
    <View style={styles.card}>
      <Text style={styles.formTitle}>Split a bill with {friend.name}</Text>

      <Text style={styles.label}>Bill value</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={billValue}
        onChangeText={setBillValue}
        placeholder="0"
      />

      <Text style={styles.label}>Your expense</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={yourExpense}
        onChangeText={setYourExpense}
        placeholder="0"
      />

      <Text style={styles.label}>Friend's expense</Text>
      <TextInput style={[styles.input, styles.readOnlyInput]} value={`${friendExpense}`} editable={false} />

      <Text style={styles.label}>Who paid the bill?</Text>
      <View style={styles.payerRow}>
        <TouchableOpacity
          style={[styles.choiceButton, payer === "you" && styles.choiceButtonActive]}
          onPress={() => setPayer("you")}
        >
          <Text style={styles.choiceText}>You paid</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.choiceButton, payer === "friend" && styles.choiceButtonActive]}
          onPress={() => setPayer("friend")}
        >
          <Text style={styles.choiceText}>Friend paid</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Split Bill</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f6f1e5",
  },
  container: {
    padding: 16,
    paddingBottom: 28,
  },
  heading: {
    fontSize: 28,
    fontWeight: "700",
    color: "#3b2e1d",
  },
  subHeading: {
    marginTop: 4,
    marginBottom: 14,
    color: "#6b5b45",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
  friendRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  friendInfo: {
    flex: 1,
    marginLeft: 10,
  },
  friendName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1f1f1f",
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#efefef",
  },
  positiveText: {
    marginTop: 2,
    color: "#2f8f3d",
  },
  negativeText: {
    marginTop: 2,
    color: "#c0392b",
  },
  evenText: {
    marginTop: 2,
    color: "#666",
  },
  form: {
    marginTop: 12,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
    color: "#3b2e1d",
  },
  label: {
    marginTop: 8,
    marginBottom: 5,
    color: "#3b2e1d",
    fontWeight: "500",
  },
  input: {
    borderWidth: 1,
    borderColor: "#e8dfcf",
    backgroundColor: "#fffdf7",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  readOnlyInput: {
    color: "#555",
  },
  button: {
    backgroundColor: "#eb8b2d",
    borderRadius: 8,
    paddingVertical: 11,
    alignItems: "center",
    marginTop: 12,
  },
  buttonSmall: {
    backgroundColor: "#eb8b2d",
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  buttonText: {
    color: "white",
    fontWeight: "700",
  },
  payerRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 4,
  },
  choiceButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#e0d1ba",
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: "center",
  },
  choiceButtonActive: {
    backgroundColor: "#fde2c6",
    borderColor: "#eb8b2d",
  },
  choiceText: {
    color: "#3b2e1d",
    fontWeight: "600",
  },
  emptyText: {
    color: "#6b5b45",
    textAlign: "center",
  },
});
