import Button from "./ui/Button"
import Form from "./ui/Form"
import Input from "./ui/Input"
import { useState } from "react"

const LoginForm = () => {

  return (
    <Form onSubmit={e => { e.preventDefault(); alert('Login submitted!'); }}>
      <h1 className="text-3xl font-bold">Login to Your Account</h1>
      <Input type="email" name="email"  required />
      <Input type="password" name="password"  required />
      <Button variant="secondary">Login</Button>
    </Form>
  )
}

export default LoginForm