import { useState } from "react";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import AuthLayout from "../../components/layout/AuthLayout";
import { toast, ToastContainer } from "react-toast";
import { login } from "../../features/auth/authThunk";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

   const dispatch = useDispatch()
  const {loading } = useSelector((state) => state.auth)
  const navigate = useNavigate()

  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value});
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.email.trim() ||  !form.password.trim()) return toast.error("all fields are required")

  try {
      const response = await dispatch(login(form)).unwrap()
      toast.success(response.message)

      if(response.status == true){
        setTimeout(() => {
    navigate("/dashboard")
        },1000)
      }

  } catch (error) {
    toast.error(error)
  }

    setForm({
      email: "",
      password: "",
    })

  };

  return (
    <AuthLayout>
      <h2 className="text-xl font-bold mb-4">Login</h2>

      <form onSubmit={handleSubmit} className="space-y-3">
        <Input name="email" label="Email" value={form.email} onChange={handleChange}/>
        <Input name="password" type="password" label="Password" value={form.password} onChange={handleChange}/>

        <Button text="Login"/>
      </form>

      <ToastContainer />
    </AuthLayout>
  );
};

export default Login