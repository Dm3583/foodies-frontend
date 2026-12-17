import { useState } from 'react';
import SignInModal from '../SignInModal/SignInModal';
import SignUpModal from '../SignUpModal/SignUpModal';

interface AuthModalsProps {
  onClose: () => void;
}

// Sign in modal with the "Create an account" link that switches to Sign up
// (and back), so guests can register from any place that asks them to sign in.
export default function AuthModals({ onClose }: AuthModalsProps) {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');

  return mode === 'signin' ? (
    <SignInModal onClose={onClose} onSwitchToSignUp={() => setMode('signup')} />
  ) : (
    <SignUpModal onClose={onClose} onSwitchToSignIn={() => setMode('signin')} />
  );
}
