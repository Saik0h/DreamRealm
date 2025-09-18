import { useQuery } from "@tanstack/react-query";

export const useFeedQuery = () => {
  return useQuery({
    queryKey: ["feed"],
    queryFn: async (): Promise<{ id: number; content: string }[]> => {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve([
            { id: 1, content: "First feed item" },
            { id: 2, content: "Second feed item" },
          ]);
        }, 1000);
      });
    },
  });
};