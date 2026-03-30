import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import { Button, Card, Form } from "react-bootstrap";
import { useForm } from "react-hook-form";
import type { LoginForm } from "../types";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "../schema";
import LoadingSpinner from "../utils/loading";
import ToastMessages from "../utils/toastMessages";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useDispatch } from "react-redux";
import { USER_LOGIN } from "../redux/types";

const LOGIN_MUTATION = gql`
    mutation login($email: String!, $password: String!){
            login(email: $email, password: $password){
                token
            }
    }
`

const Login = () => {
    const navigate = useNavigate();
    const {setIsAuthenticated} = useAuth();
    const dispatch = useDispatch();
    const [login, {loading, error}] = useMutation(LOGIN_MUTATION, {
        onCompleted: (data: any) => {
            localStorage.setItem("token", data?.login?.token);
            setIsAuthenticated(true);
            dispatch({type: USER_LOGIN, payload: data});
            navigate('/')
        }
    });
    console.log('error', error?.message)
    const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>({
        resolver: zodResolver(loginSchema)
    })

    const handleLogin = (data: LoginForm) => {
        const { email, password } = data;
        login({
            variables: {
                email, password
            }
        })
    }
    return (
        <div className="container d-flex justify-content-center align-items-center" style={{ marginTop: "10px" }}>
        {error && <ToastMessages title={"Login"} message={error.message} variant="danger" /> }
            <Card style={{ width: '28rem' }} border="dark">
                <Card.Header className="bg-gray text-dark text-center">Login</Card.Header>
                <Card.Body>
                    <LoadingSpinner loading={loading} />
                    <Form className="mb-3" onSubmit={handleSubmit(handleLogin)}>
                        <Form.Group className="mb-3" controlId="formBasicEmail">
                            <Form.Label>Email address</Form.Label>
                            <Form.Control {...register("email")} name="email"
                                isInvalid={!!errors.email}
                                type="email"
                                placeholder="Enter email" />
                            <Form.Control.Feedback type="invalid">
                                {errors.email?.message}
                            </Form.Control.Feedback>
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="formBasicPassword">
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
                        <div className="text-center">
                            <Button variant="secondary" type="submit">
                                login
                            </Button>
                        </div>
                    </Form>
                </Card.Body>
            </Card>
        </div>
    )
}

export default Login;