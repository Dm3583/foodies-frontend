import { Formik, Form, type FormikHelpers } from 'formik';
import toast from 'react-hot-toast';
import * as Yup from 'yup';
import Modal from '../Modal/Modal';
import Button from '../Button/Button';
import Input from '../Input/Input';
import { useAuthStore } from '../../store/authStore';
import {
  getErrorMessage,
  getErrorStatus,
} from '../../services/getErrorMessage';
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
    .trim()
    .min(2, 'At least 2 characters')
    .max(100, 'At most 100 characters')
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
  const register = useAuthStore((state) => state.register);

  const handleSubmit = async (
    values: SignUpValues,
    { setFieldError }: FormikHelpers<SignUpValues>,
  ) => {
    if (onSubmit) {
      await onSubmit(values);
      return;
    }
    try {
      await register({ ...values, name: values.name.trim() });
      onClose();
    } catch (error) {
      const message = getErrorMessage(error, 'Failed to create an account');
      // 409 — the email is already registered: show it under the field.
      if (getErrorStatus(error) === 409) {
        setFieldError('email', message);
      } else {
        toast.error(message);
      }
    }
  };

  return (
    <Modal onClose={onClose} ariaLabel='Sign up'>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting, errors, touched, getFieldProps }) => (
          <Form className={form.form} noValidate>
            <h2 className={form.title}>Sign up</h2>

            <div className={form.fields}>
              <Input
                type='text'
                label='Name'
                placeholder='Name*'
                {...getFieldProps('name')}
                error={touched.name ? errors.name : undefined}
              />
              <Input
                type='email'
                label='Email'
                placeholder='Email*'
                {...getFieldProps('email')}
                error={touched.email ? errors.email : undefined}
              />
              <Input
                type='password'
                label='Password'
                placeholder='Password'
                {...getFieldProps('password')}
                error={touched.password ? errors.password : undefined}
              />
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
