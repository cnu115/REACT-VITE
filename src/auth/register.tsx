import { Button, Card, Form } from "react-bootstrap";
import ToastMessages from "../utils/toastMessages";
import LoadingSpinner from "../utils/loading";
import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, type RegistrationForm } from "../schema";
import { useNavigate } from "react-router-dom";

const REGISTER_MUTATION = gql`
    mutation createUser($name: String!, $email: String!, $password: String!, $age: Int!){
        createUser(name: $name, email: $email, password: $password, age: $age){
            _id,
            name,
            email,
            age
        }
    }
`;

const Register = () => {
    const navigate = useNavigate();
    const [createUser, { loading, error }] = useMutation(REGISTER_MUTATION, {
        onCompleted: () => {
            navigate('/login')
        }
    });
    console.log('error', error)
    const { register, handleSubmit, formState: { errors } } = useForm<RegistrationForm>({
        resolver: zodResolver(registerSchema)
    })
    const handleRegister = (data: RegistrationForm) => {
        const { confirmPassword, age, ...payload } = data;

        createUser({
            variables: {
                ...payload,
                age: age ? Number(age) : null
            },
        });
    }

    const getErrorMessage = (error: any) => {
        if (!error) return "";
        const gqlError = error;
        console.log('gqlError', gqlError)
        if (gqlError?.message.includes("duplicate key")) {
            return "Email already exists";
        }
        return gqlError?.message || "Something went wrong";
    };
    return (
        <div className="container d-flex justify-content-center align-items-center" style={{ marginTop: "10px" }}>
            {error && (
                <ToastMessages
                    title="Register"
                    message={getErrorMessage(error)}
                    variant="danger"
                />
            )}
            <Card style={{ width: '28rem' }} border="dark">
                <Card.Header className="bg-gray text-dark text-center">Register</Card.Header>
                <Card.Body>
                    <LoadingSpinner loading={loading} />
                    <Form className="mb-3" onSubmit={handleSubmit(handleRegister)}>
                        <Form.Group className="mb-3" controlId="name">
                            <Form.Label>name</Form.Label>
                            <Form.Control {...register("name")}
                                isInvalid={!!errors.name}
                                type="text"
                                placeholder="Enter name" />
                            <Form.Control.Feedback type="invalid">
                                {errors.name?.message}
                            </Form.Control.Feedback>
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="email">
                            <Form.Label>Email address</Form.Label>
                            <Form.Control {...register("email")}
                                isInvalid={!!errors.email}
                                type="email"
                                placeholder="Enter email" />
                            <Form.Control.Feedback type="invalid">
                                {errors.email?.message}
                            </Form.Control.Feedback>
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="age">
                            <Form.Label>age</Form.Label>
                            <Form.Control {...register("age", { valueAsNumber: true })}
                                isInvalid={!!errors.age}
                                type="number"
                                placeholder="Enter age" />
                            <Form.Control.Feedback type="invalid">
                                {errors.age?.message}
                            </Form.Control.Feedback>
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="password">
                            <Form.Label>Password</Form.Label>
                            <Form.Control
                                {...register("password")}
                                type="password"
                                placeholder="Password"
                                isInvalid={!!errors.password}
                            />
                            <Form.Control.Feedback type="invalid">
                                {errors.password?.message}
                            </Form.Control.Feedback>
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="confirmPassword">
                            <Form.Label>Confirm Password</Form.Label>
                            <Form.Control
                                {...register("confirmPassword")}
                                type="password"
                                placeholder="Confirm password"
                                isInvalid={!!errors.confirmPassword}
                            />
                            <Form.Control.Feedback type="invalid">
                                {errors.confirmPassword?.message}
                            </Form.Control.Feedback>
                        </Form.Group>
                        <div className="text-center">
                            <Button variant="secondary" type="submit">
                                Register
                            </Button>
                        </div>
                    </Form>
                </Card.Body>
            </Card>
        </div>
    )
}

export default Register;