import {  YoutubePlayer} from "@/components/YoutubePlayer";
import { useLocalSearchParams } from "expo-router";
import { ScrollView, Text, View } from "react-native";

export default function FightDetails() {
  const { id, videoId } = useLocalSearchParams<{
    id: string;
    videoId: string;
  }>();

  return (
    <ScrollView className="flex-1 bg-[#F7F3ED]">
      <View className="w-full h-56">
        <YoutubePlayer videoId={videoId} />
      </View>

      <View className="p-6">
        <Text className="text-[#1C1917] text-3xl font-extrabold">
          Naruto VS Sasuke
        </Text>

        <Text className="text-[#7C3AED] text-lg font-bold mt-1">
          Naruto Shippuden
        </Text>

        <Text className="text-[#78716C] text-base mt-4">
          Uma das batalhas mais marcantes de Naruto Shippuden.
        </Text>

        <Text className="text-[#1C1917] text-xl font-bold mt-6">
          Informações da luta
        </Text>

        <Text className="text-[#78716C] mt-2">
          ⭐ Nota: 9.8
        </Text>

        <Text className="text-[#78716C] mt-1">
          ⚔️ Naruto Uzumaki VS Sasuke Uchiha
        </Text>
      </View>
    </ScrollView>
  );
}