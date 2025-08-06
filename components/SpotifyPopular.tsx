import { StyleSheet, View } from "react-native";
import { ThemedText } from "./ThemedText";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import SimpleLineIcons from "@expo/vector-icons/SimpleLineIcons";
import { Image } from "expo-image";

interface SpotifyPopularProps {
  text: string;
  position: number;
  streams: string;
  isExplicit?: boolean;
  imageURL: string;
}

const blurhash =
  "|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[";

export function SpotifyPopular({
  text,
  position,
  streams,
  isExplicit,
  imageURL,
}: SpotifyPopularProps) {
  return (
    <View style={styles.container}>
      <ThemedText type="semibold" style={{ paddingHorizontal: 16 }}>
        {position}
      </ThemedText>

      <View style={styles.infos}>
        <Image
          source={imageURL}
          placeholder={{ blurhash }}
          contentFit="cover"
          transition={1000}
          style={styles.image}
        />
        <View style={styles.stats}>
          <ThemedText type="bold">{text}</ThemedText>

          <View style={styles.streamsContainer}>
            <ThemedText>
              {isExplicit ? (
                <MaterialIcons name="explicit" size={20} color="gray" />
              ) : (
                ""
              )}
            </ThemedText>
            <ThemedText style={{ color: "gray" }}>{streams}</ThemedText>
          </View>
        </View>
      </View>

      <SimpleLineIcons name="options" size={20} color="gray" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  infos: {
    flexDirection: "row",
    width: "80%",
    gap: 12
  },

  stats: {
    alignItems: "flex-start",
    justifyContent: "center",
    gap: 4,
  },

  streamsContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },

  image: {
    width: 50,
    height: 50,
    backgroundColor: "#0553",
    borderRadius: 4
  },
});
