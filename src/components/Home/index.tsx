import { Card } from "@/components/Card";
import { fights } from "@/data";
import { router } from "expo-router";
import { Text, TextInput, ScrollView, View } from "react-native";

export function Home() {
  function handleFightPress(id: string, videoId: string) {
    router.push({
      pathname: "/fights/[id]",
      params: { id, videoId },
    });
  }

  return (
    <ScrollView className="w-full bg-[#F7F3ED] p-6 pt-12">
      <Text className="text-[#7C3AED] text-4xl font-extrabold leading-tight">
        Anime
      </Text>

      <Text className="text-[#1C1917] text-2xl font-bold leading-snug">
        Battles
      </Text>

      <Text className="text-[#78716C] text-base mt-1 mb-6 font-medium">
        As Melhores Lutas dos Animes
      </Text>

      <TextInput
        placeholder="Buscar lutas ou animes"
        placeholderTextColor="#78716C"
        className="w-full h-12 bg-[#1C1917] text-white px-4 rounded-xl border-2 border-[#5B21B6] mb-6"
      />

      <Text className="text-[#1C1917] text-xl font-bold mb-2">
        Em Destaque
      </Text>

      {fights.map((fight) => (
        <Card
          key={fight.id}
          title={fight.titulo}
          nameAnime={fight.anime}
          notice={String(fight.nota)}
          img={fight.img}
          onPress={() => handleFightPress(fight.id, fight.videoId)}
        />
      ))}

      <Text className="text-[#580dad]">Mais Populares</Text>
      
    <View className="flex-1 justify-center items-center">
     <Text className="text-3xl mt-10">BORAAAAAAA</Text>

     {fights.map((fight) => (
        <Card
          key={fight.id}
          title={fight.titulo}
          nameAnime={fight.anime}
          notice={String(fight.nota)}
          img={fight.img}
          onPress={() => handleFightPress(fight.id, fight.videoId)}
        />
      ))}

    </View>
    </ScrollView>
  );
}