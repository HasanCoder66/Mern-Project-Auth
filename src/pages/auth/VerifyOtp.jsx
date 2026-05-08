import { useState } from "react";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import AuthLayout from "../../components/layout/AuthLayout";
import { verifyOtp } from "../../features/auth/authThunk";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from 'react-toast'


const VerifyOtp = () => {
  const [form, setForm] = useState({
    email: "",
    otp: "",
  });

  const dispatch = useDispatch()
  const {loading } = useSelector((state) => state.auth)
  const navigate =useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.email.trim() || !form.otp.trim()) return toast.error("all fields are required")

    try {
      const response = await dispatch(verifyOtp(form)).unwrap()
      toast.success(response.message)

      if (response.status == true) {
        setTimeout(() => {
          navigate("/login")
        }, 1000)
      }

    } catch (error) {
      toast.error(error)
    }

    setForm({
      email: "",
      otp: "",
    })

  };

  return (
    <AuthLayout>
      <h2 className="text-xl font-bold mb-4">Verify OTP</h2>

      <form onSubmit={handleSubmit} className="space-y-3">
        <Input name="email" label="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <Input name="otp" label="OTP" value={form.otp} onChange={(e) => setForm({ ...form, otp: e.target.value })} />

        <Button text="Verify" loading={loading}/>
      </form>
      <ToastContainer />
    </AuthLayout>
  );
};

export default VerifyOtp