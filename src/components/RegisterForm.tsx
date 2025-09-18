import Button from "./ui/Button"
import Form from "./ui/Form"
import FormText from "./ui/FormText"
import Input from "./ui/Input"

const RegisterForm = () => {
  return (
    <Form>
      <h1>Register</h1>
      <FormText label="Username">
        <Input type="text" id="username" name="username" required />
      </FormText>

      <FormText label="Email">
        <Input type="email" id="email" name="email" required />
      </FormText>

      <FormText label="Password">
        <Input type="password" id="password" name="password" required />
      </FormText>

      <Button variant="secondary">
        Register
      </Button>
    </Form>
  )
}

export default RegisterForm