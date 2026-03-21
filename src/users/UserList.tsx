import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import type { GetAllUsers } from "../types";
import { Button, Card, Table } from "react-bootstrap";
import { useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { BsFillTrash3Fill, BsPencilSquare } from "react-icons/bs";

const GET_ALL_USERS = gql`
    query GetAllUsers{
        getAllUsers{
            _id
            name
            email
        }
    }
`
const UserList = () => {
    const { data, error } = useQuery<GetAllUsers>(GET_ALL_USERS);
    const { clearToken } = useAuth();
    console.log('error', error?.message)
    useEffect(() => {
        if (error && error.message === "Not authenticated") {
            clearToken();
        }
    }, [error])
    return (
        <div className="container" style={{ marginTop: "15px" }}>
            <Card>
                <Card.Header>
                    Users
                </Card.Header>
                <Card.Body>
                    <div>
                        <Table striped bordered hover>
                            <thead>
                                <tr>
                                    <th>Id</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Age</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data?.getAllUsers?.map(item => {
                                    return <tr key={item._id}>
                                        <td>{item._id}</td>
                                        <td>{item.name}</td>
                                        <td>{item.email}</td>
                                        <td>{item.age}</td>
                                        <td>
                                            <div className="d-flex gap-2">
                                                <Button size="sm">
                                                    <BsPencilSquare />
                                                </Button>
                                                <Button variant="danger" size="sm">
                                                    <BsFillTrash3Fill />
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                })}
                            </tbody>
                        </Table>
                    </div>
                </Card.Body>
            </Card>
        </div>
    )
}

export default UserList;