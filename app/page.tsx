import { HomeContent } from "@/components/home-content";

export default function Home() {
  const showVisits = Boolean(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN);
  return <HomeContent showVisits={showVisits} />;
}
