import { useEffect, useRef } from "react";

export function useAutoScroll(messages) {
  const boxRef = useRef(null);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;

    const scrollDown = () => {
      box.scrollTop = box.scrollHeight;
    };

    scrollDown();
    box.addEventListener("load", scrollDown, true);
    return () => box.removeEventListener("load", scrollDown, true);
  }, [messages]);

  return boxRef;
}