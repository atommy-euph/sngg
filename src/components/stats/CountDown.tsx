import { useState, useEffect } from "react";
import { Text } from "native-base";

interface Props {
  deadline: number;
}

export function CountDown({ deadline }: Props) {
  const [sec, setSec] = useState(() =>
    Math.max(0, Math.ceil((deadline - Date.now()) / 1000))
  );

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const refresh = () => {
      clearTimeout(timer);
      const remaining = deadline - Date.now();
      setSec(Math.max(0, Math.ceil(remaining / 1000)));
      if (remaining > 0 && !document.hidden) {
        // Align the next refresh with the displayed second, even after a delay.
        timer = setTimeout(refresh, remaining % 1000 || 1000);
      }
    };

    refresh();
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("pageshow", refresh);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("pageshow", refresh);
    };
  }, [deadline]);

  const time = [Math.floor(sec / 3600), Math.floor(sec / 60) % 60, sec % 60]
    .map(value => String(value).padStart(2, "0"))
    .join(":");
  return (
    <Text fontWeight="bold" fontSize={22}>
      {time}
    </Text>
  );
}
