import { useRouter } from "vue-router";

export function useNavigate() {
  const router = useRouter();

  function navigate(path: string) {
    router.push(path);
    history.pushState(null, '', path);
  }
  return {navigate};
}
