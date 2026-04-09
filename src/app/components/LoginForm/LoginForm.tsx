import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { Button, Input, Stack, Text, TextAlign } from "@alphacore/ui-kit";

import { useMutation } from "@apollo/client/react";
import { LOGIN_MUTATION } from "../../graphql/mutations/login";
import type { Login, LoginResponse } from "../../shared/types/auth";
import style from "./LoginForm.module.scss";

interface LoginFormValues {
  email: string;
  password: string;
}

interface LoginFormProps {
  onSuccess: () => void;
}

export const LoginForm = ({ onSuccess }: LoginFormProps) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const {
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const [login] = useMutation<LoginResponse, Login>(LOGIN_MUTATION);

  const onSubmit = async (data: LoginFormValues) => {
    try {
      const { data: response } = await login({
        variables: {
          email: data.email,
          password: data.password,
        },
      });

      if (!response) throw new Error();

      localStorage.setItem("token", response.token);
      onSuccess();
    } catch (error) {
      setError("root", {
        message: "Неверный логин или пароль",
      });
      console.error(error);
    }
  };

  return (
    <Stack className={style.wrapper}>
      <form onSubmit={handleSubmit(onSubmit)} className={style.form}>
        <Text variant="Font4" align={TextAlign.CENTER}>
          Войдите в свой аккаунт
        </Text>
        <Controller
          name="email"
          control={control}
          rules={{
            required: "Введите адрес электронной почты",
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: "Введите корректный email",
            },
          }}
          render={({ field }) => (
            <Input
              label="Адрес электронной почты"
              className={style.customInput}
              value={email}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                setEmail(e.target.value);
                field.onChange(e);
              }}
              error={errors.email?.message}
            />
          )}
        />

        <Controller
          name="password"
          control={control}
          rules={{
            required: "Введите пароль",
            minLength: {
              value: 4,
              message: "Пароль должен быть не менее 4 символов",
            },
          }}
          render={({ field }) => (
            <Input
              label="Пароль"
              className={style.customInput}
              type="password"
              value={password}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                setPassword(e.target.value);
                field.onChange(e);
              }}
              passwordField
              error={errors.root?.message || errors.password?.message}
            />
          )}
        />

        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Загрузка..." : "Продолжить"}
        </Button>

        <Button className={style.supportButton} type="button" variant="clear">
          Не удается войти в систему?
        </Button>
      </form>
    </Stack>
  );
};
