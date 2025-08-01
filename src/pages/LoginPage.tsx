import { useForm, type SubmitHandler } from "react-hook-form"
import { useAppDispatch } from "../store/hooks";
import { login } from "../store/login/thunk";
import { useSelector } from "react-redux";
import type { RootState } from "../store/store";
import { Navigate } from "react-router";
import { BeatLoader } from "react-spinners";

export const LoginPage = () => {

  // react-hook-form
  type Inputs = {
    email: string,
    password: string,
  }

  const dispatch = useAppDispatch();
  const {hasError, loginState} = useSelector((state:RootState) => state.login);

  const {register, handleSubmit, formState: {errors}} = useForm<Inputs>();

  const onSubmit:SubmitHandler<Inputs> = (data) =>  {
     dispatch(login(data));
  }; 

  return (
    <>
        <section className="w-[320px] md:w-[550px] py-10 space-y-2 rounded-md bg-white mx-auto mt-[50px] md:mt-[200px] shadow-2xl">
          <div>
            <h2 className="text-2xl md:text-[28px] text-gray-800 flex items-center justify-center gap-3 font-[500]"> <span className="material-symbols-outlined " style={{fontSize: 30}}>login</span> Iniciar Sesion</h2>
            <p className="text-sm px-5 md:px-0 text-center flex gap-2 justify-center items-center py-3 w-[80%] mx-auto md:w-full text-gray-700"><span className="material-symbols-outlined text-blue-500">info</span> Ingresa tus credenciales para acceder al sistema</p>
          </div>

          <form className="px-6 md:px-12 py-1 md:py-3 space-y-5 md:space-y-10" onSubmit={handleSubmit(onSubmit)}>

            <section className="space-y-1">
              <label className="text-[#3d3f41] font-[500]">Correo Electrónico</label>
              <div className="flex items-center gap-4 border-[1px] border-gray-300 p-2 rounded-md mt-1">
                <span className="material-symbols-outlined" style={{color: "#919294"}}>mail</span>
                <input {...register("email", {required: true})} type="text" placeholder="correo@ejemplo.com" className="border-0 w-full focus:outline-0 text-[#3d3f41] placeholder:text-[#545353]" />
              </div>
              {errors.email ? <span className="text-red-400">Este campo es requerido!</span> : hasError && <span className="text-red-400">Usuario incorrecto</span>}
            </section>

            <section className="space-y-1">
              <div className="md:flex items-center justify-between">
                <label htmlFor="" className="text-[#3d3f41] font-[500]">Contraseña</label>
                <p className="flex items-center gap-3 text-blue-500"><span className="material-symbols-outlined py-1 md:py-0">vpn_key</span> ¿Olvidaste tu contraseña?</p>
              </div>
              <div className="flex items-center gap-4 border-[1px] border-gray-300 p-2 rounded-md">
                <span className="material-symbols-outlined" style={{color: "#919294"}}>lock</span>
                <input {...register("password", {required: true})} type="password" placeholder="********" className="placeholder:text-[#545353] border-0 w-full focus:outline-0 text-[#3d3f41]" />
              </div>
              {errors.email ? <span className="text-red-400">Este campo es requerido!</span> : hasError && <span className="text-red-400">Contraseña incorrecta</span>}
            </section>

            <button className="flex w-full py-2 items-center justify-center gap-3 rounded-md mx-auto bg-black text-white">
              
               {/* */}
               <span className="material-symbols-outlined " style={{fontSize: 25}}>login</span> Iniciar sesión
               {
                  loginState === "checking-credentials" ? <BeatLoader color="#fff" /> : loginState === "authenticated" && <Navigate to='/dashboard' />
               }
            </button>

          </form>
          <div className="text-center mt-3 md:flex md:gap-3 md:justify-center">
            <p className="flex items-center justify-center gap-2 md:gap-4 text-gray-600"><span className="material-symbols-outlined text-gray-700">help</span> Necesitas ayuda?</p>
            <span className="text-blue-500 underline">Contacta a soporte</span>
          </div>
        </section>
        <p className="flex items-center justify-center gap-3 text-[13px] tracking-tighter text-gray-500 mt-4"><span className="material-symbols-outlined">verified_user</span> Este es un sistema seguro. Tus datos están protegidos.</p>
      </>
  )
}
