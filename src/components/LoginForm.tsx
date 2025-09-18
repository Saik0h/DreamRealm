import Button from "./ui/Button";
import Form from "./ui/Form";
import FormText from "./ui/FormText";
import Input from "./ui/Input";

const LoginForm = () => {
  return (
    <Form
      onSubmit={(e) => {
        e.preventDefault();
        alert("Login submitted!");
      }}
    >
      <h1 className="text-3xl font-bold">Login to Your Account</h1>

      <FormText label="Email">
        <Input type="email" id="email" name="email" required />
      </FormText>

      <FormText label="Password">
        <Input type="password" id="password" name="password" required />
      </FormText>

      <Button variant="secondary" type="submit" className="w-full">
        Login
      </Button>
    </Form>
  );
};

export default LoginForm;
