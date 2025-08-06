import { Link } from "expo-router";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  Dimensions,
} from "react-native";
import { Image } from "expo-image";
import Ionicons from "@expo/vector-icons/Ionicons";

import { ThemedText } from "../../components/ThemedText";
import { theme } from "../../constants/theme";
import { useState } from "react";
import { SpotifyPopular } from "../../components/SpotifyPopular";

const blurhash =
  "|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[";

const { width: screenWidth } = Dimensions.get("window");

export default function Spotify() {
  const [isFollowing, setIsFollowing] = useState(false);

  const streams = 1000;
  const streamsFormatted = new Intl.NumberFormat("pt-BR").format(streams);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <View style={styles.nameAndImage}>
          <Image
            style={styles.image}
            source="https://cdn.discordapp.com/attachments/1126974457710379090/1396232986692816986/image.png?ex=6893c04c&is=68926ecc&hm=844ef3df08e312b269f614651cbbb536f870bed1e4ebda3a2566c24d2b61db8f&"
            placeholder={{ blurhash }}
            contentFit="cover"
            transition={1000}
          />

          <Link href="/social" asChild>
            <Ionicons
              name="arrow-back-circle"
              color="white"
              style={styles.backButton}
            />
          </Link>

          <ThemedText type="bold" style={styles.text}>
            MC João
          </ThemedText>
        </View>

        <View style={styles.subHeader}>
          <View style={styles.stats}>
            <ThemedText type="bold" style={styles.textStats}>
              55.552 ouvintes mensais
            </ThemedText>
            <ThemedText type="bold" style={styles.textStats}>
              R$ 0,001/stream
            </ThemedText>
          </View>

          <View style={styles.subHeaderButtons}>
            <Pressable
              style={[
                styles.followButton,
                { backgroundColor: isFollowing ? "white" : "transparent" },
              ]}
              onPress={() => setIsFollowing(!isFollowing)}
            >
              <ThemedText
                type="semibold"
                style={{ color: isFollowing ? "black" : "white" }}
              >
                {isFollowing ? "Following" : "Follow"}
              </ThemedText>
            </Pressable>

            <View style={styles.play}>
              <Ionicons name="shuffle" size={36} color="gray" />
              <Ionicons name="play-circle" size={52} color="#05df72" />
            </View>
          </View>
        </View>
      </View>

      <View style={styles.popularList}>
        <ThemedText type="bold" style={styles.popular}>
          Popular
        </ThemedText>
        <SpotifyPopular
          imageURL="https://media.discordapp.net/attachments/1126974457710379090/1394073791402872852/fa9ca67e-cf2b-4821-9df1-ad1c68740e57.png?ex=6893ce64&is=68927ce4&hm=7eab40f51e96393c1bb3197b7c096aa160919594ba35d2f3b6f22aa1a41be118&=&format=webp&quality=lossless&width=648&height=648"
          position={1}
          streams={streamsFormatted}
          text="Sexo"
          isExplicit
        />

        <SpotifyPopular
          imageURL="https://media.discordapp.net/attachments/1126974457710379090/1394073791402872852/fa9ca67e-cf2b-4821-9df1-ad1c68740e57.png?ex=6893ce64&is=68927ce4&hm=7eab40f51e96393c1bb3197b7c096aa160919594ba35d2f3b6f22aa1a41be118&=&format=webp&quality=lossless&width=648&height=648"
          position={2}
          streams={streamsFormatted}
          text="Sexo"
          isExplicit
        />

        <SpotifyPopular
          imageURL="https://media.discordapp.net/attachments/1126974457710379090/1394073791402872852/fa9ca67e-cf2b-4821-9df1-ad1c68740e57.png?ex=6893ce64&is=68927ce4&hm=7eab40f51e96393c1bb3197b7c096aa160919594ba35d2f3b6f22aa1a41be118&=&format=webp&quality=lossless&width=648&height=648"
          position={3}
          streams={streamsFormatted}
          text="Sexo"
          isExplicit
        />

        <SpotifyPopular
          imageURL="https://media.discordapp.net/attachments/1126974457710379090/1394073791402872852/fa9ca67e-cf2b-4821-9df1-ad1c68740e57.png?ex=6893ce64&is=68927ce4&hm=7eab40f51e96393c1bb3197b7c096aa160919594ba35d2f3b6f22aa1a41be118&=&format=webp&quality=lossless&width=648&height=648"
          position={4}
          streams={streamsFormatted}
          text="Sexo"
          isExplicit
        />

        <SpotifyPopular
          imageURL="https://media.discordapp.net/attachments/1126974457710379090/1394073791402872852/fa9ca67e-cf2b-4821-9df1-ad1c68740e57.png?ex=6893ce64&is=68927ce4&hm=7eab40f51e96393c1bb3197b7c096aa160919594ba35d2f3b6f22aa1a41be118&=&format=webp&quality=lossless&width=648&height=648"
          position={5}
          streams={streamsFormatted}
          text="Sexo"
          isExplicit
        />
      </View>

      <View style={styles.about}>
        <ThemedText type="bold" style={styles.popular}>
          Sobre
        </ThemedText>

        <View>
          <Image
            source="https://cdn.discordapp.com/attachments/1126974457710379090/1396232986692816986/image.png?ex=6893c04c&is=68926ecc&hm=844ef3df08e312b269f614651cbbb536f870bed1e4ebda3a2566c24d2b61db8f&"
            placeholder={{ blurhash }}
            contentFit="cover"
            transition={1000}
            style={styles.aboutImage}
          />

          <View style={styles.aboutText}>         
            <View style={{ flexDirection: "row", gap: 4, alignItems: "center" }}>
              <ThemedText type="semibold" style={{ fontSize: screenWidth * 0.06}}>{streamsFormatted}</ThemedText>
               <ThemedText>OUVINTES MENSAIS</ThemedText>
            </View>

            <ThemedText>
              MC João, cantor da periferia e blá blá blá blá blá blá blá blá blá
              blá blá blá blá blá blá
            </ThemedText>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingBottom: 24,
  },

  header: {
    width: "100%",
  },

  nameAndImage: {
    width: screenWidth,
    aspectRatio: 1.4, // em vez de height fixa
    position: "relative",
  },

  backButton: {
    position: "absolute",
    top: 0,
    left: 0,
    fontSize: screenWidth * 0.1, // responsivo
    margin: 12,
    opacity: 0.7,
  },

  text: {
    position: "absolute",
    bottom: 0,
    left: 0,
    padding: 16,
    paddingLeft: 20,
    fontSize: screenWidth * 0.07, // responsivo
  },

  image: {
    flex: 1,
    width: "100%",
    backgroundColor: "#0553",
  },

  subHeader: {
    marginTop: 8,
    paddingHorizontal: 12,
  },

  stats: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  textStats: {
    fontSize: screenWidth * 0.035,
    color: theme.colors.muted,
  },

  subHeaderButtons: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 8,
  },

  followButton: {
    paddingHorizontal: 28,
    paddingVertical: 8,
    borderRadius: 99,
    borderWidth: 1,
    borderColor: "white",
  },

  play: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },

  popularList: {
    gap: 12,
    paddingHorizontal: 12,
  },

  popular: {
    paddingBottom: 8,
    marginTop: 24,
    fontSize: screenWidth * 0.05,
  },

  about: {
    paddingHorizontal: 12,
  },

  aboutText: {
    position: "absolute",
    bottom: 0,
    left: 0,
    paddingHorizontal: 16,
    paddingVertical: 32
  },

  aboutImage: {
    marginTop: 12,
    width: screenWidth * 0.9,
    aspectRatio: 1,
    alignSelf: "center",
    marginBottom: 24,
    position: "relative"
  },
});
