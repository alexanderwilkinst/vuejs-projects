import { ref, watchEffect } from "vue";
export function useFetch(url) {
  const data = ref(null);
  const error = ref(null);
  watchEffect(async () => {
    try {
      data.value = await fetch(url).then((r) => r.json());
    } catch (e) {
      error.value = e;
    }
  });
  return { data, error };
}
