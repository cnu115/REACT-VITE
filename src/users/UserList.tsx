import { gql } from "@apollo/client";
import { useMutation, useQuery } from "@apollo/client/react";
import type { GetAllUsers, User } from "../types";
import { Button, Card, Table } from "react-bootstrap";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { BsFillTrash3Fill, BsPencilSquare } from "react-icons/bs";
import ToastMessages from "../utils/toastMessages";
import CommonPagination from "../utils/pagination";
import UserSearch from "./Search";
import useDebounce from "../CustomHooks/useDebounce";
import UserEdit from "./UserEdit";

const GET_ALL_USERS = gql`
    query GetAllUsers($page: Int!, $limit: Int!, $search: String!){
        getAllUsers(page: $page, limit: $limit, search: $search){
          page
          total
          limit
          data {
            _id
            name
            email
            age
          }
        }
    }
`
const DELETE_USER_MUTATION = gql`
    mutation DeleteUser($id: String!) {
    deleteUser(id: $id) {
      success
      message
      user {
        _id
        email
        name
        age
      }
    }
}
`
const UserList = () => {
    const [isToastMessage, setIsToastMessage] = useState<boolean>(false);
    const [toastMessage, setToastMessage] = useState<string | null>(null);
    const [modal, setModal] = useState<boolean>(false);
    const [user, setUser] = useState<User | null>(null)
    const [search, setSearch] = useState<string>("")
    const debouncedSearch = useDebounce(search, 500);
    // console.log('debouncedSearch', debouncedSearch, search)
    const { clearToken } = useAuth();
    const [page, setPage] = useState<number>(1);
    const limit = 2
    const { data, error } = useQuery<GetAllUsers>(GET_ALL_USERS, {
        variables: {
            page,
            limit,
            search: debouncedSearch
        },
        fetchPolicy: "cache-and-network", // ✅ real-world usage
    });

    const total = data?.getAllUsers?.total || 0;
    const users: User[] = data?.getAllUsers?.data || [];
    const [deleteUser, { error: mutationError }] = useMutation(DELETE_USER_MUTATION, {
        refetchQueries: [{
            query: GET_ALL_USERS,
            variables: {
                page,
                limit
            }
        }], // ✅
        awaitRefetchQueries: true, // optional but cleaner
        onCompleted: (data: any) => {
            // debugger;
            if (data.deleteUser.success) {
                setIsToastMessage(true);
                setToastMessage(`${data.deleteUser.user.name} is deleted successfully`);
            }
        }
    })


    useEffect(() => {
        if (error && error.message === "Not authenticated") {
            clearToken();
        }
    }, [error]);

    const handleDelete = (id: string) => {
        deleteUser({
            variables: {
                id
            }
        });
    }
    const handleEdit = (id: string) => {
        if (users.length > 0) {
            const user = users?.find(u => u._id === id);
            setUser(user ?? null);
            setModal(true);
        }
    }
    const handleCloseModal = () => {
        setModal(false)
    }
    return (
        <div className="container d-flex justify-content-center align-items-center" style={{ marginTop: "15px" }}>
            {isToastMessage && <ToastMessages title={"User delete"} message={toastMessage || ""} variant="success" />}
            {mutationError && <ToastMessages title={"User delete"} message={mutationError.message} variant="danger" />}
            {modal && <UserEdit show={modal} user={user} closeModal={handleCloseModal}/>}
            <Card>
                <Card.Header>
                    Users
                </Card.Header>
                <Card.Body>
                    <div className="row d-flex justify-content-end">
                        <div className="col-sm-4">
                            <UserSearch searchText={search} setSearchText={setSearch} />
                        </div>
                    </div>
                    <div style={{ marginTop: "10px" }}>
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
                                {users.length > 0 ? users?.map(item => {
                                    return <tr key={item._id}>
                                        <td>{item._id}</td>
                                        <td>{item.name}</td>
                                        <td>{item.email}</td>
                                        <td>{item.age}</td>
                                        <td>
                                            <div className="d-flex gap-2">
                                                <Button size="sm">
                                                    <BsPencilSquare onClick={() => handleEdit(item._id)} />
                                                </Button>
                                                <Button variant="danger" size="sm" onClick={() => handleDelete(item._id)}>
                                                    <BsFillTrash3Fill />
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                }) : <tr className="align-middle">
                                    <td colSpan={5}>No data available in the table</td></tr>}
                            </tbody>
                        </Table>
                        <div className="d-flex justify-content-end">
                            {<CommonPagination page={page} setPage={setPage} limit={limit} total={total} />}
                        </div>
                    </div>
                </Card.Body>
            </Card>
        </div>
    )
}

export default UserList;