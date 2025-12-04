import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
export function GameOverScreen({ life, setTimer, setLife, setScore, timeout }) {
  const safe = useSafeAreaInsets();
  function restart() {
    setTimer(5);
    setLife(3);
    setScore(0);
    clearInterval(timeout.current);
    timeout.current = setInterval(() => {
      setTimer((time) => time - 1);
    }, 1000);
  }
  return life <= 0 ? (
    <View style={{ paddingBottom: safe.bottom }}>
      <Pressable
        onPressOut={restart}
        className="active:bg-blue-800 bg-green-600 mt-2 w-1/2 m-auto rounded-2xl"
      >
        <Text className="text-center">Intentarlo de nuevo?</Text>
      </Pressable>
    </View>
  ) : (
    <View></View>
  );
}
