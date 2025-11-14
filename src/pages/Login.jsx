import LoginForm from '../components/auth/LoginForm';

const Login = () => {
  return (
    <div className="py-10 bg-gray-50 min-h-screen flex items-center justify-center">
      <div className="max-w-md w-full p-8 space-y-8 bg-white shadow-xl rounded-lg">
        <h2 className="text-3xl font-bold text-center text-gray-900">
          Welcome Back!
        </h2>
        <LoginForm />
      </div>
    </div>
  );
};

export default Login;