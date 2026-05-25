import { useContext, useEffect, useState } from "react";
import useAddPhoto from "../../firebaseHooks/useAddPhoto";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ThemeContext } from "@/Context/ThemeContext";
import useRegister from "@/firebaseHooks/useRegister";
import useLogin from "@/firebaseHooks/useLogin";
import { UserContext } from "@/Context/UserContext";
import useAuthState from "@/firebaseHooks/useAuthState";
import { useNavigate } from "react-router";
const Login = () => {
  const { theme } = useContext(ThemeContext);
  const { createAccount, isPending: registerPending } = useRegister();
  const { loginUser, isPending: loginPending } = useLogin();
  const [email, setEmail] = useState([]);
  const [password, setPassword] = useState([]);
  const [newAcc, setNewAcc] = useState(false);
  const authLoading = useAuthState();
  const { user } = useContext(UserContext);
  const navigate = useNavigate();
  const handleSubmit = () => {
    console.log(email, password);
    if (newAcc) {
      createAccount(email, password);
    } else {
      loginUser(email, password);
    }
  };
  useEffect(() => {
    if (user&&!authLoading) {
      navigate("/");
    }
  }, []);

  return (
    <div
      className={`h-full md:h-4/5 lg:h-min w-10/12 flex flex-col mx-auto rounded-xl p-4 bg-[#ced4da] content-center justify-center ${theme && "darkContainer"}`}
    >
      <h1 className="mx-auto mb-3 font-bold text-2xl">
        {newAcc ? "Register" : "Login"}
      </h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit(e);
        }}
        className={`w-full max-w-xs p-8 rounded-md ${theme ? "bg-[#353839]" : "bg-[#e9ecef]"} mx-auto`}
      >
        <FieldSet>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="email">Username</FieldLabel>
              <Input
                id="email"
                type="email"
                placeholder="janedoe@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <FieldDescription>
                Choose an Email for your account.
              </FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="password">Password</FieldLabel>
              <FieldDescription>
                Must be at least 8 characters long.
              </FieldDescription>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </Field>
            <a
              className="text-sm hover:underline hover:cursor-pointer"
              onClick={() => setNewAcc(!newAcc)}
            >
              {newAcc ? "Already have an Account?" : "Don't have an Account?"}
            </a>
          </FieldGroup>
          <Button
            variant="outline"
            className={`hover:bg-red-500 dark:hover:bg-red-500 hover:text-white duration-200 ease-linear}`}
            type="submit"
            disabled={loginPending || registerPending}
          >
            {newAcc ? "Register" : "Login"}
          </Button>
        </FieldSet>
      </form>
    </div>
  );
};
export default Login;
