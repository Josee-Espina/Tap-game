//array con las flechas a presionar
const arrows = ["↖", "↑", "↗", "←", "*", "→", "↙", "↓", "↘"];
//posicion del array de las flechas

import { useEffect, useState } from "react";
import { View, Text } from "react-native";
export function GameScreen({
  button,
  setLife,
  life,
  setScore,
  setTimer,
  timeout,
}) {
  //Ultima flecha a presionar
  const [lastArrow, setLastArrow] = useState("firstRender");

  //Efecto para verificar si la flecha presionada es correcta
  useEffect(() => {
    //si es el primer render no hara la comprobacion
    if (lastArrow == "firstRender") {
      setLastArrow(arrows[Math.floor(Math.random() * 9)]);

      return;
    }
    //si vida es menor igual a 0 detiene el contador
    if (life <= 0) {
      clearInterval(timeout.current);
      return;
    }
    /*si la flecha presionada es igual a la flecha a presionar aumenta un punto
       de otro modo baja una vida*/
    if (button === lastArrow || button[0] === lastArrow) {
      setScore((score) => score + 1);
      setTimer(5);
      setLastArrow(arrows[Math.floor(Math.random() * 9)]);
    } else {
      setLife((lastLife) => lastLife - 1);
      console.log(life);
      if (life == 1) {
        clearInterval(timeout.current);
      }
      setLastArrow(arrows[Math.floor(Math.random() * 9)]);
      setTimer(5);
    }
  }, [button]);

  return (
    <View className="">
      <Text className="text-9xl text-center">{lastArrow}</Text>
    </View>
  );
}
