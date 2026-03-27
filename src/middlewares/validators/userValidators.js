import * as yup from "yup";

export const registerUserSchema = yup.object({
  name: yup.string().required("O campo nome é obrigatório"),
  email: yup
    .string()
    .required("O campo e-mail é obrigatório")
    .email("Digite um e-mail válido"),
  password: yup
    .string()
    .required("O campo senha é obrigatório")
    .min(6, "A senha deve conter no mínimo 6 caracteres."),
});

export const loginSchema = yup.object({
  email: yup
    .string()
    .required("O campo e-mail é obrigatório")
    .email("Digite um e-mail válido"),
  password: yup
    .string()
    .required("O campo senha é obrigatório")
    .min(6, "A senha deve conter no mínimo 6 caracteres."),
});

export const updateUserSchema = yup.object({
  name: yup.string(),
  email: yup.string().email("Digite um e-mail válido"),
  password: yup.string().min(6, "A senha deve conter no mínimo 6 caracteres."),
});
