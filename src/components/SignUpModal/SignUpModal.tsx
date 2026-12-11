import { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import clsx from 'clsx';
import Modal from '../Modal/Modal';
import Button from '../Button/Button';
import Icon from '../Icon/Icon';
import { useAuthStore } from '../../store/authStore';
import form from '../../styles/authForm.module.css';

export interface SignUpValues {
  name: string;
  email: string;
  password: string;
}

interface SignUpModalProps {
  onClose: () => void;
  /** When provided, renders the "Sign in" link that switches modals. */
  onSwitchToSignIn?: () => void;
  /** Override the submit handler (e.g. to call the real API). */
  onSubmit?: (values: SignUpValues) => void | Promise<void>;
}

const initialValues: SignUpValues = { name: '', email: '', password: '' };

const validationSchema = Yup.object({
  name: Yup.string()
    .min(2, 'At least 2 characters')
    .required('Name is required'),
  email: Yup.string()
    .email('Enter a valid email')
    .required('Email is required'),
  password: Yup.string()
    .min(6, 'At least 6 characters')
    .required('Password is required'),
});

export default function SignUpModal({
  onClose,
  onSwitchToSignIn,
  onSubmit,
}: SignUpModalProps) {
  const [showPassword, setShowPassword] = useState(false);
  const setAuth = useAuthStore((state) => state.setAuth);

  const handleSubmit = async (values: SignUpValues) => {
    if (onSubmit) {
      await onSubmit(values);
      return;
    }
    // Demo wiring — replace with the real sign-up API call.
    setAuth({ id: 'me', name: values.name, email: values.email }, 'demo-token');
    onClose();
  };

  return (
    <Modal onClose={onClose} ariaLabel='Sign up'>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting, errors, touched }) => (
          <Form className={form.form} noValidate>
            <h2 className={form.title}>Sign up</h2>

            <div className={form.fields}>
              <div className={form.field}>
                <div className={form.control}>
                  <Field
                    type='text'
                    name='name'
                    aria-label='Name'
                    placeholder='Name*'
                    className={clsx(
                      form.input,
                      errors.name && touched.name && form.invalid,
                    )}
                  />
                </div>
                <ErrorMessage
                  name='name'
                  component='span'
                  className={form.error}
                />
              </div>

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
                Create
              </Button>
              {onSwitchToSignIn && (
                <p className={form.switch}>
                  I already have an account?{' '}
                  <button
                    type='button'
                    className={form.switchButton}
                    onClick={onSwitchToSignIn}
                  >
                    Sign in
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
