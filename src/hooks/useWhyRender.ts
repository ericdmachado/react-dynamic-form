import { useRef } from "react";

export function useWhyRender(
  componentName: string,
  props: Record<string, any>
) {
  const previous = useRef(props);

  console.log(`🔄 Render -> ${componentName}`);

  Object.entries(props).forEach(([key, value]) => {
    if (previous.current[key] !== value) {
      console.log(`  ◽ Prop mudou: ${key}`, {
        antes: previous.current[key],
        depois: value,
      });
    }
  });

  previous.current = props;
}
