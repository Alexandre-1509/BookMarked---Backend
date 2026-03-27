import * as yup from "yup";

export const registerCollectionSchema = yup.object({
  name: yup.string().required("O campo nome é obrigatório"),
  description: yup.string().required("O campo descrição é obrigatório"),
});

export const updateCollectionSchema = yup.object({
  name: yup.string(),
  description: yup.string(),
});
