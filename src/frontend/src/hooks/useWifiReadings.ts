import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { useInternetIdentity } from './useInternetIdentity';
import type { WiFiReading, UserProfile } from '../backend';

export function useGetReadings() {
  const { actor, isFetching: actorFetching } = useActor();
  const { identity } = useInternetIdentity();

  return useQuery<WiFiReading[]>({
    queryKey: ['wifiReadings'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getReadings();
    },
    enabled: !!actor && !!identity && !actorFetching,
    retry: false,
  });
}

export function useAddReading() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (reading: WiFiReading) => {
      if (!actor) throw new Error('Actor not available');
      await actor.addReading(reading);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wifiReadings'] });
    },
  });
}

export function useClearReadings() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not available');
      await actor.clearReadings();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wifiReadings'] });
    },
  });
}

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();
  const { identity } = useInternetIdentity();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !!identity && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      await actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}
