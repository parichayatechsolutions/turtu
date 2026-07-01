import { useEffect, useRef } from 'react';
import NetInfo from '@react-native-community/netinfo';
import { useAppDispatch } from '@/store/hooks';
import { setConnectionStatus, syncActions } from '@/features/OfflineConnectionStates/Store/OfflineConnectionStatesSlice';

export function NetworkListener() {
  const dispatch = useAppDispatch();
  const wasOffline = useRef(false);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      const isOnline = state.isConnected && state.isInternetReachable !== false;
      
      let isWeak = false;
      if (state.type === 'cellular' && state.details && 'cellularGeneration' in state.details) {
        if (state.details.cellularGeneration === '2g' || state.details.cellularGeneration === '3g') {
          isWeak = true;
        }
      }
      
      if (!isOnline) {
        if (!wasOffline.current) {
          dispatch(setConnectionStatus('lost'));
          wasOffline.current = true;
          setTimeout(() => {
            NetInfo.fetch().then(currentState => {
               if (!currentState.isConnected || currentState.isInternetReachable === false) {
                 dispatch(setConnectionStatus('offline'));
               }
            });
          }, 4000);
        }
      } else {
        if (wasOffline.current) {
          dispatch(setConnectionStatus('reconnecting'));
          setTimeout(() => {
            dispatch(setConnectionStatus('syncing'));
            dispatch(syncActions());
            setTimeout(() => {
              dispatch(setConnectionStatus(isWeak ? 'weak' : 'online'));
            }, 3000);
          }, 2000);
          wasOffline.current = false;
        } else {
          dispatch(setConnectionStatus(isWeak ? 'weak' : 'online'));
        }
      }
    });

    return () => unsubscribe();
  }, [dispatch]);

  return null;
}
