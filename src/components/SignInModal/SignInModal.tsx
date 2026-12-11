import { Formik, Form, type FormikHelpers } from 'formik';
import toast from 'react-hot-toast';
import * as Yup from 'yup';
import Modal from '../Modal/Modal';
import Button from '../Button/Button';
import Input from '../Input/Input';
import { useAuthStore } from '../../store/authStore';
import { getErrorMessage } from '../../services/getErrorMessage';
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
  const login = useAuthStore((state) => state.login);

  const handleSubmit = async (
    values: SignInValues,
    { setFieldValue, setFieldTouched }: FormikHelpers<SignInValues>,
  ) => {
    if (onSubmit) {
      await onSubmit(values);
      return;
    }
    try {
      await login(values);
      onClose();
    } catch (error) {
      toast.error(getErrorMessage(error, 'Failed to sign in'));
      await setFieldValue('password', '', false);
      await setFieldTouched('password', false, false);
    }
  };

  return (
    <Modal onClose={onClose} ariaLabel='Sign in'>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting, errors, touched, getFieldProps }) => (
          <Form className={form.form} noValidate>
            <h2 className={form.title}>Sign in</h2>

            <div className={form.fields}>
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
