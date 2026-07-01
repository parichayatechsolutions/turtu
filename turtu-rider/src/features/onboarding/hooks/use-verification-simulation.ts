import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { applyVerificationResults } from '../store/onboarding-slice';
import { useToast } from '@/components/ui';
import {
  selectVerificationItems,
  selectApprovalScreenMode,
  selectProfile,
  selectVehicle,
  selectDocuments,
} from '../store/selectors';
import type { VerificationItem } from '../types';

export function useVerificationSimulation() {
  const dispatch = useAppDispatch();
  const { show } = useToast();

  const reduxItems = useAppSelector(selectVerificationItems);
  const reduxMode = useAppSelector(selectApprovalScreenMode);
  const profile = useAppSelector(selectProfile);
  const vehicle = useAppSelector(selectVehicle);
  const documents = useAppSelector(selectDocuments);

  const items = reduxItems.length > 0 ? reduxItems : [
    {
      key: 'profile',
      name: 'Profile details',
      meta: profile.fullName || 'Suresh Kumar',
      status: 'approved' as const,
    },
    {
      key: 'aadhaar',
      name: 'Aadhaar / KYC',
      meta: documents.AADHAAR.fileName || 'aadhaar_front.jpg',
      status: 'pending' as const,
    },
    {
      key: 'dl',
      name: 'Driving Licence',
      meta: documents.DRIVING_LICENCE.fileName || 'dl_scan.jpg',
      status: 'pending' as const,
    },
    {
      key: 'rc',
      name: 'Vehicle RC',
      meta: documents.VEHICLE_RC.fileName || 'rc_book.jpg',
      status: 'pending' as const,
    },
    {
      key: 'vehicle',
      name: 'Vehicle details',
      meta: vehicle.make && vehicle.model
        ? `${vehicle.make} ${vehicle.model}`
        : 'Vehicle & registration',
      status: 'pending' as const,
    },
  ];

  useEffect(() => {
    if (reduxMode !== 'pending') return;

    if (reduxItems.length === 0) {
      dispatch(applyVerificationResults([
        { key: 'profile', name: 'Profile details', meta: profile.fullName || 'Suresh Kumar', status: 'approved' },
        { key: 'aadhaar', name: 'Aadhaar / KYC', meta: documents.AADHAAR.fileName || 'aadhaar_front.jpg', status: 'pending' },
        { key: 'dl', name: 'Driving Licence', meta: documents.DRIVING_LICENCE.fileName || 'dl_scan.jpg', status: 'pending' },
        { key: 'rc', name: 'Vehicle RC', meta: documents.VEHICLE_RC.fileName || 'rc_book.jpg', status: 'pending' },
        { key: 'vehicle', name: 'Vehicle details', meta: vehicle.make && vehicle.model ? `${vehicle.make} ${vehicle.model}` : 'Vehicle & registration', status: 'pending' },
      ]) as any);
      return;
    }

    const interval = setInterval(() => {
      // Find first pending item
      const updatedItems = reduxItems.map((item) => ({ ...item }));
      const pendingItem = updatedItems.find((item) => item.status === 'pending');

      if (!pendingItem) {
        clearInterval(interval);
        return;
      }

      if (pendingItem.key === 'rc') {
        const isCameraRC = documents.VEHICLE_RC.uploadSource === 'camera';
        if (isCameraRC) {
          pendingItem.status = 'rejected';
          pendingItem.rejectReason = 'RC document must be uploaded from gallery. Direct camera capture is not allowed.';
          show('Vehicle RC rejected', 'error');
        } else {
          pendingItem.status = 'approved';
          show('Vehicle RC verified successfully', 'success');
        }
      } else {
        pendingItem.status = 'approved';
        show(`${pendingItem.name} verified successfully`, 'success');
      }

      dispatch(applyVerificationResults(updatedItems) as any);

      // Check if all are now approved
      const allApproved = updatedItems.every((item) => item.status === 'approved');
      if (allApproved) {
        show('Approved! Welcome to Turtu 🎉', 'success');
        clearInterval(interval);
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [reduxMode, reduxItems, documents.VEHICLE_RC.uploadSource]);

  return { items };
}
