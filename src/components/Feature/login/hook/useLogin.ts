import { useMutation } from '@tanstack/react-query'
import type { LoginDTO } from '../dto/login.dto'
import { loginService } from '../service/loginService'

export const useLogin = () => {
  const mutation = useMutation({
    mutationKey: ['login'],
    mutationFn: (payload: LoginDTO) => loginService.login(payload),
  })

  return mutation
}
