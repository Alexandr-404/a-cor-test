import { useHistory } from "react-router-dom";

import { LoginForm } from "../../components/LoginForm/LoginForm";
import { Logo } from "../../../assets/logo";
import style from "./LoginPage.module.scss";
import { Stack } from "@alphacore/ui-kit";

export const LoginPage = () => {
  const history = useHistory();

  const handleLoginSuccess = () => {
    history.push("/main");
  };

  return (
    <Stack className={style.wrapper}>
      <Logo className={style.logo} />
      <LoginForm onSuccess={handleLoginSuccess} />
    </Stack>
  );
};
