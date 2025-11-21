import { useContext, useState, useEffect } from "react";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { getRoles, postLogin } from "../../services/apiServices";

const LoginPage = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [roles, setRoles] = useState([]);
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      username: "",
      password: "",
      rol: ""
    }
  });
  useEffect(() => {
    getRoles().then((result)=>{
      if(result.status != 200){
        setRoles([]);
      }
      else{
        setRoles(result.data.recordset);
      }
    });
  }, []);

  const onSubmit = async (data: any) => {
    try {
      const result = await postLogin(data.username, data.password, data.rol).then();
      console.log(result);
      if(result.status != 200){
        alert('Credenciales erroneas');
        return;
      }
      login(result.data);
      navigate('/dashboard');
    } catch (error) {
      alert('Error al hacer login');
    }

  };

  return (
    <div className="row justify-content-center h-100">
      <div className="col-12 col-lg-6 align-self-center">
        <main className="form-signin w-100 m-auto"> 
          <form onSubmit={handleSubmit(onSubmit)}> 
            <h1 className="h3 mb-3 fw-normal">Inicio de sesion</h1> 
            <div className="form-floating"> 
              <input type="email" className="form-control" id="floatingInput" placeholder="name@example.com" 
                {...register("username", { required: true })}/> 
              <label htmlFor="floatingInput">Correo electronico</label> 
            </div> 
            {errors.username && <span >El usuario es requerido</span>}
            <div className="form-floating mt-2"> 
              <input type="password" className="form-control" id="floatingPassword" placeholder="Password"
                {...register("password", { required: true })}/> 
              <label htmlFor="floatingPassword">Contraseña</label> 
            </div>
            {errors.password && <span>La contraseña es requerida</span>}
            <div className="form-floating mt-2">
              <select className="form-select" id="floatingRol"
                {...register("rol", { required: true })}>
                <option selected value=''>Seleccionar un rol</option>
                {roles.map((r:any)=>(
                  <option value={r.RolId} key={r.RolId}>{r.Descripcion}</option>
                ))}
              </select>
              <label htmlFor="floatingRol">Rol</label> 
            </div>
            {errors.rol && <span>El rol es requerido</span>}
            <button className="btn btn-primary w-100 py-2 mt-2" type="submit">Iniciar Sesion</button>
          </form> 
        </main>
      </div>
    </div>
  );
};

export default LoginPage;