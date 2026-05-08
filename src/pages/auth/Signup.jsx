import { useState } from "react";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import AuthLayout from "../../components/layout/AuthLayout";
import { useDispatch, useSelector } from "react-redux";
import { signup } from "../../features/auth/authThunk";
import { ToastContainer, toast } from 'react-toast'
import { useNavigate } from "react-router-dom";


const Signup = () => {
  const [form, setForm] = useState({
    userName: "",
    email: "",
    password: "",
    age: ""
  });

  const dispatch = useDispatch()
  const {loading } = useSelector((state) => state.auth)
  const navigate =useNavigate()


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.email.trim() || !form.age.trim() || !form.userName.trim() || !form.password.trim()) return toast.error("all fields are required")

    // dispatch(signup(form))
  try {
      const response = await dispatch(signup(form)).unwrap()
      toast.success(response.message)

      if(response.status == true){
        setTimeout(() => {
navigate("/verify-otp")
        },1000)
      }

  } catch (error) {
    toast.error(error)
  }




    setForm({
      email: "",
      password: "",
      age: "",
      userName: ""

    })

  };

  return (
    <AuthLayout>
      <h2 className="text-xl font-bold mb-4">Signup</h2>

      <form onSubmit={handleSubmit} className="space-y-3">
        <Input name="userName" label="Username" value={form.userName} onChange={handleChange} />
        <Input name="email" label="Email" value={form.email} onChange={handleChange} />
        <Input name="password" type="password" label="Password" value={form.password} onChange={handleChange} />
        <Input name="age" label="Age" value={form.age} onChange={handleChange} />

        <Button text="Signup" loading={loading}/>
      </form>

      <ToastContainer />
    </AuthLayout>
  );
};

export default Signup;