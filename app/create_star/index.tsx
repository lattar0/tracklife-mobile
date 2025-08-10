import { Link } from "expo-router";
import {
  Dimensions,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Image } from "expo-image";
import { theme } from "../../constants/theme";
import { useState } from "react";
import * as ImagePicker from "expo-image-picker";
import { Input } from "../../components/Input";
import { ThemedText } from "../../components/ThemedText";
import DropDownPicker from "react-native-dropdown-picker";

const profileImg = require("../../assets/profiles.jpg");
const { width: screenWidth } = Dimensions.get("window");

export default function CreateStar() {
  const [isFocused, setIsFocused] = useState(false);
  const [image, setImage] = useState<string | null>(null);

  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(null);
  const [items, setItems] = useState([
    { label: "Apple", value: "apple" },
    { label: "Banana", value: "banana" },
    { label: "Pear", value: "pear" },
  ]);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Link href="/social">
          <Ionicons name="arrow-back" size={32} color="white" />
        </Link>
      </View>

      <View>
        <View style={styles.nameAndPhotoContainer}>
          <Pressable onPress={pickImage}>
            {image ? (
              <Image source={{ uri: image }} style={styles.profileImage} />
            ) : (
              <Image source={profileImg} style={styles.profileImage} />
            )}
          </Pressable>

          <TextInput
            style={[
              styles.artistNameInput,
              isFocused
                ? styles.artistNameInputFocused
                : styles.artistNameInputBlurred,
            ]}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Digite o nome artístico..."
            placeholderTextColor={theme.colors.blurred}
            selectionColor={theme.colors.blurred}
          />
        </View>

        <View style={styles.formContainer}>
          <Input placeholder="Digite o primeiro nome">
            <ThemedText>Primeiro nome</ThemedText>
          </Input>

          <Input placeholder="Digite o segundo nome">
            <ThemedText>Segundo nome</ThemedText>
          </Input>

          <DropDownPicker
            open={open}
            value={value}
            items={items}
            setOpen={setOpen}
            setValue={setValue}
            setItems={setItems}
            placeholder={"Choose a fruit."}
            style={styles.selector}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },

  header: {
    paddingHorizontal: 32,
    paddingVertical: 32,
    alignSelf: "flex-start",
  },

  nameAndPhotoContainer: {
    alignItems: "center",
    gap: 16,
    width: screenWidth * 0.6,
  },

  profileImage: {
    width: screenWidth * 0.3,
    aspectRatio: 1,
    borderRadius: 99,
  },

  artistNameInput: {
    borderBottomWidth: 2,
    paddingVertical: 12,
    paddingHorizontal: 16,
    textAlign: "center",
    color: theme.colors.white,
    fontSize: screenWidth * 0.04,
    width: "100%",
  },

  artistNameInputBlurred: {
    borderColor: theme.colors.focused,
  },

  artistNameInputFocused: {
    borderColor: theme.colors.blurred,
  },

  formContainer: {
    alignItems: "center",
    flexDirection: "column",
    marginVertical: 40,
    gap: 20,
    width: screenWidth * 0.6,
    alignSelf: "center",
  },

  selector: {
    width: "100%",
    backgroundColor: theme.colors.focused,
    color: theme.colors.white
  }
});
