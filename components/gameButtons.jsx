import { Pressable, Text } from "react-native";

export function GameButton({ arrow, setPressButton, pressValue }) {
  //Funcion para cambiar la flecha
  function handleClick() {
    if (pressValue == arrow) {
      setPressButton([arrow]);
      return;
    }
    setPressButton(arrow);
  }
  return (
    <Pressable
      onPressOut={handleClick}
      className="active:bg-blue-700 bg-blue-200 grow "
    >
      <Text className="text-center p-5 text-4xl">{arrow}</Text>
    </Pressable>
  );
}
