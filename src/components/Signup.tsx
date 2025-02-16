import { useState } from "react";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { signup } from "@/database/db";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    // Call your signup function here
    signup(email, password, confirmPassword);
  };

  return (
    <form onSubmit={handleSubmit}>
      <Label>
        Email:
        <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </Label>
      <br />
      <Label>
        Password:
        <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </Label>
      <br />
      <Label>
        Confirm Password:
        <Input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
      </Label>
      <br />
      <button type="submit">Signup</button>
    </form>
  );
};
export default Signup;
