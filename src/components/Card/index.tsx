import {
  ImageBackground,
  ImageSourcePropType,
  Pressable,
  Text,
  View,
} from "react-native";

type Props = {
  title: string;
  nameAnime: string;
  notice: string;
  img: ImageSourcePropType;
  onPress: () => void;
};

export function Card({
  title,
  nameAnime,
  notice,
  img,
  onPress,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      className="w-full my-3 rounded-2xl overflow-hidden border-2 border-[#5B21B6] bg-[#1C1917]"
    >
      <ImageBackground
        source={img}
        className="w-full h-64 justify-between p-4 items-center"
      >
        <View className="self-end bg-[#F97316] px-3 py-1 rounded-full">
          <Text className="text-white font-bold text-xs">
            ⭐ {notice}
          </Text>
        </View>

        <View className="px-10 rounded-lg">
          <Text className="text-white font-bold text-xl">
            {title}
          </Text>

          <Text className="text-[#fae105] text-sm font-medium">
            {nameAnime}
          </Text>
        </View>
      </ImageBackground>
    </Pressable>
  );
}