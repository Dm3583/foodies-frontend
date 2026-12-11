import { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import clsx from 'clsx';
import Modal from '../Modal/Modal';
import Button from '../Button/Button';
import Icon from '../Icon/Icon';
import { useAuthStore } from '../../store/authStore';
import form from '../../styles/authForm.module.css';

export interface SignInValues {
  email: string;
  password: string;
}

interface SignInModalProps {
  onClose: () => void;
  /** When provided, renders the "Create an account" link that switches modals. */
  onSwitchToSignUp?: () => void;
  /** Override the submit handler (e.g. to call the real API). */
  onSubmit?: (values: SignInValues) => void | Promise<void>;
}

const initialValues: SignInValues = { email: '', password: '' };

const validationSchema = Yup.object({
  email: Yup.string()
    .email('Enter a valid email')
    .required('Email is required'),
  password: Yup.string()
    .min(6, 'At least 6 characters')
    .required('Password is required'),
});

export default function SignInModal({
  onClose,
  onSwitchToSignUp,
  onSubmit,
}: SignInModalProps) {
  const [showPassword, setShowPassword] = useState(false);
  const setAuth = useAuthStore((state) => state.setAuth);

  const handleSubmit = async (values: SignInValues) => {
    if (onSubmit) {
      await onSubmit(values);
      return;
    }
    // Demo wiring — replace with the real sign-in API call.
    setAuth(
      { id: 'me', name: values.email.split('@')[0], email: values.email },
      'demo-token',
    );
    onClose();
  };

  return (
    <Modal onClose={onClose} ariaLabel='Sign in'>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting, errors, touched }) => (
          <Form className={form.form} noValidate>
            <h2 className={form.title}>Sign in</h2>

            <div className={form.fields}>
              <div className={form.field}>
                <div className={form.control}>
                  <Field
                    type='email'
                    name='email'
                    aria-label='Email'
                    placeholder='Email*'
                    className={clsx(
                      form.input,
                      errors.email && touched.email && form.invalid,
                    )}
                  />
                </div>
                <ErrorMessage
                  name='email'
                  component='span'
                  className={form.error}
                />
              </div>

              <div className={form.field}>
                <div className={form.control}>
                  <Field
                    type={showPassword ? 'text' : 'password'}
                    name='password'
                    aria-label='Password'
                    placeholder='Password'
                    className={clsx(
                      form.input,
                      form.hasToggle,
                      errors.password && touched.password && form.invalid,
                    )}
                  />
                  <button
                    type='button'
                    className={form.toggle}
                    aria-label={
                      showPassword ? 'Hide password' : 'Show password'
                    }
                    aria-pressed={showPassword}
                    onClick={() => setShowPassword((prev) => !prev)}
                  >
                    <Icon name={showPassword ? 'eye' : 'eye-off'} size={20} />
                  </button>
                </div>
                <ErrorMessage
                  name='password'
                  component='span'
                  className={form.error}
                />
              </div>
            </div>

            <div className={form.actions}>
              <Button type='submit' fullWidth disabled={isSubmitting}>
                Sign in
              </Button>
              {onSwitchToSignUp && (
                <p className={form.switch}>
                  Don&apos;t have an account?{' '}
                  <button
                    type='button'
                    className={form.switchButton}
                    onClick={onSwitchToSignUp}
                  >
                    Create an account
                  </button>
                </p>
              )}
            </div>
          </Form>
        )}
      </Formik>
    </Modal>
  );
}
