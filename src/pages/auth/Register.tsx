import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import "./Auth.css";
import { useNavigate } from "react-router-dom";

interface RegisterForm {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const schema = yup.object().shape({
  firstName: yup.string().required("Họ không được để trống"),
  lastName: yup.string().required("Tên không được để trống"),
  email: yup.string().email("Email sai định dạng").required("Email không được để trống"),
  password: yup.string().min(6, "Mật khẩu tối thiểu 6 ký tự").required("Không được để trống"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Mật khẩu không trùng khớp")
    .required("Xác nhận mật khẩu không được để trống")
});

const Register: React.FC = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterForm>({
    resolver: yupResolver(schema)
  });

  const onSubmit = (data: RegisterForm) => {
    console.log(data);
    alert("Đăng ký thành công!");
    navigate("/login");
  };

  return (
    <div className="auth-container">
      <h2>Register</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input placeholder="First name" {...register("firstName")} />
        <p>{errors.firstName?.message}</p>

        <input placeholder="Last name" {...register("lastName")} />
        <p>{errors.lastName?.message}</p>

        <input placeholder="Email" {...register("email")} />
        <p>{errors.email?.message}</p>

        <input type="password" placeholder="Password" {...register("password")} />
        <p>{errors.password?.message}</p>

        <input type="password" placeholder="Confirm Password" {...register("confirmPassword")} />
        <p>{errors.confirmPassword?.message}</p>

        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
};

export default Register;
