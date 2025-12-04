import { StatusBar } from "expo-status-bar";
import { Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { GameScreen } from "./gameScreen";
import { useState, useRef, useEffect } from "react";
import { GameButton } from "./gameButtons";
import { GameOverScreen } from "./gameOverScreen";

export function Main() {
  const [pressButton, setPressButton] = useState("");
  const [life, setLife] = useState(3);
  const [score, setScore] = useState(0);
  const [timer, setTimer] = useState(5);
  const timeout = useRef("");
  const safe = useSafeAreaInsets();

  useEffect(() => {
    if (!timeout.current) {
      timeout.current = setInterval(() => {
        setTimer((time) => time - 1);
      }, 1000);
    }
    if (timer == 0) {
      setLife(life - 1);

      if (life > 1) {
        setTimer(5);
        return;
      }
      clearInterval(timeout.current);
    }
  }, [timer]);

  return (
    <View
      style={{
        flex: 1,
        paddingTop: safe.top,
        backgroundColor: "#0f172a",
      }}
    >
      {/* HEADER - Barra de estado (arriba) */}
      <View
        style={{
          backgroundColor: "#93c5fd",
          borderRadius: 12,
          padding: 12,
          margin: 8,
          flexDirection: "row",
          justifyContent: "space-around",
        }}
      >
        <Text style={{ fontWeight: "bold", fontSize: 16 }}>Vidas: {life}</Text>
        <Text style={{ fontWeight: "bold", fontSize: 16 }}>
          Puntuación: {score}
        </Text>
        {life > 0 && <Text style={{ fontSize: 16 }}>Tiempo: {timer}</Text>}
      </View>

      {/* MAIN CONTENT - Juego (en medio) */}
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          padding: 16,
        }}
      >
        <View
          style={{
            backgroundColor: "#93c5fd",
            borderRadius: 20,
            margin: 8,
            width: "100%",
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <GameScreen
            button={pressButton}
            setLife={setLife}
            life={life}
            setScore={setScore}
            setTimer={setTimer}
            timeout={timeout}
          />
        </View>
      </View>

      {/* FOOTER - Controles (abajo) */}
      <View
        style={{
          backgroundColor: "black",
        }}
      >
        {/* Fila 1 de botones */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            marginBottom: 0,
          }}
        >
          <GameButton
            arrow="↖"
            setPressButton={setPressButton}
            pressValue={pressButton}
          />
          <GameButton
            arrow="↑"
            setPressButton={setPressButton}
            pressValue={pressButton}
          />
          <GameButton
            arrow="↗"
            setPressButton={setPressButton}
            pressValue={pressButton}
          />
        </View>

        {/* Fila 2 de botones */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            marginBottom: 0,
          }}
        >
          <GameButton
            arrow="←"
            setPressButton={setPressButton}
            pressValue={pressButton}
          />
          <GameButton
            arrow="*"
            setPressButton={setPressButton}
            pressValue={pressButton}
          />
          <GameButton
            arrow="→"
            setPressButton={setPressButton}
            pressValue={pressButton}
          />
        </View>

        {/* Fila 3 de botones */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            paddingBottom: safe.bottom,
          }}
        >
          <GameButton
            arrow="↙"
            setPressButton={setPressButton}
            pressValue={pressButton}
          />
          <GameButton
            arrow="↓"
            setPressButton={setPressButton}
            pressValue={pressButton}
          />
          <GameButton
            arrow="↘"
            setPressButton={setPressButton}
            pressValue={pressButton}
          />
        </View>

        {/* Pantalla de Game Over */}
        <GameOverScreen
          life={life}
          setScore={setScore}
          setLife={setLife}
          setTimer={setTimer}
          timeout={timeout}
        />
      </View>

      <StatusBar style="auto" />
    </View>
  );
}
