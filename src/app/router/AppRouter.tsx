import { Switch, Route, Redirect } from "react-router-dom";
import { LoginPage } from "../pages/LoginPage";
import { MainPage } from "../pages/MainPage";

const isAuth = () => !!localStorage.getItem("token");

export const AppRouter = () => {
  return (
    <Switch>
      <Route path="/login" component={LoginPage} />

      <Route
        path="/main"
        render={() => (isAuth() ? <MainPage /> : <Redirect to="/login" />)}
      />

      <Redirect to="/login" />
    </Switch>
  );
};
