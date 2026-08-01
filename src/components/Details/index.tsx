import { View, Text, ScrollView } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { fights } from "@/data";
import { YoutubePlayer } from "@/components/YoutubePlayer";

export default function FightDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const fight = fights.find((f) => f.id === id);

  if (!fight) {
    return (
      <View className="flex-1 items-center justify-center bg-[#1C1917]">
        <Text className="text-white">Luta não encontrada.</Text>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-[#1C1917]">
      <View style={{ height: 250 }}>
        <YoutubePlayer videoId={fight.videoId} />
      </View>

      <View className="p-4">
        <Text className="text-white font-bold text-2xl">
          {fight.titulo}
        </Text>

        <Text className="text-[#fae105] text-base font-medium mt-1">
          {fight.anime}
        </Text>

        <Text className="text-gray-300 mt-3">
          {fight.descricao}
        </Text>

        <View className="mt-4">
          <Text className="text-white font-bold text-lg">
            Informações da luta
          </Text>
          <Text className="text-gray-300 mt-1">
            ⭐ Nota: {fight.nota}
          </Text>
          <Text className="text-gray-300">
            ⚔ {fight.confronto}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}