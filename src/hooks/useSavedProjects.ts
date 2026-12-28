import { useCallback, useState } from 'react';

const LIKED_KEY = 'rammutle_saved_projects';

function readInitialLikes(): string[] {
  try {
    const raw = window.localStorage.getItem(LIKED_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string') : [];
  } catch {
    return [];
  }
}

export function useSavedProjects() {
  const [likedIds, setLikedIds] = useState<string[]>(readInitialLikes);

  const toggleLike = useCallback((id: string) => {
    setLikedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        window.localStorage.setItem(LIKED_KEY, JSON.stringify(next));
      } catch {
        // Ignore restricted storage contexts
      }
      return next;
    });
  }, []);

  return {
    likedSet: new Set(likedIds),
    toggleLike
  };
}
