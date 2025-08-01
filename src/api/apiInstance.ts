import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios"
//                               axios trabaja internamente con ese tipo
export const apiClient = axios.create({
    baseURL: 'https://apibookingsaccomodations-production.up.railway.app/api/V1'
})

// interceptor para insertar el token en cada peticion realizada 
apiClient.interceptors.request.use(
    // (config: AxiosRequestConfig): AxiosRequestConfig (tipado base cuando se hace una solicitud manual) -> Ts espera un tipo mas especifico para interceptores
    (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
        // InternalAxiosRequestConfig -> subtipado interno que utiliza axios dentro del interceptor, incluye headers y otras propiedades adicionales
    const token = sessionStorage.getItem('token')
    if (token && config.headers) {
        // porque config.headers ? aunque este definido, Ts no lo garantiza 
      config.headers['Authorization'] = `Bearer ${token}`
    }

    return config
  },
  (error: AxiosError) => {
    return Promise.reject(error)
  }

)