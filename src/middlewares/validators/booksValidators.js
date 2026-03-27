import * as yup from "yup";

export const registerBookSchema = yup.object({
  title: yup.string().required("O campo titulo é obrigatório"),
  author: yup.string().required("O campo author é obrigatório"),
  isbn: yup.string().required("O campo isbn é obrigatório"),
  path: yup.string(),
});
