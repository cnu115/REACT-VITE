import { render, screen } from "@testing-library/react";
import UserList from "../users/UserList";

jest.mock("@apollo/client/react", () => ({
    useQuery: () => ({
        data: {
            getAllUsers: {
                total: 1,
                data: [
                    {
                        _id: "1",
                        name: "Srinivas",
                        email: "test@gmail.com",
                        age: 30,
                    },
                ],
            },
        },
        error: null,
    }),
    useMutation: () => [jest.fn(), {}],
}))

// Mock other dependencies
jest.mock("../context/AuthContext", () => ({
  useAuth: () => ({ clearToken: jest.fn() }),
}));

jest.mock("../CustomHooks/useDebounce", () => ({
  __esModule: true,
  default: (val: string) => val,
}));

jest.mock("../utils/pagination", () => () => <div>Pagination</div>);
jest.mock("../utils/toastMessages", () => () => <div>Toast</div>);
jest.mock("../users/Search", () => ({
  __esModule: true,
  default: () => <input data-testid="search" />,
}));
jest.mock("react-bootstrap", () => ({
  Button: (props: any) => <button {...props} />,
  Card: (props: any) => <div>{props.children}</div>,
  Table: (props: any) => <table>{props.children}</table>,
}));

jest.mock("react-icons/bs", () => ({
  BsFillTrash3Fill: () => <span>delete-icon</span>,
  BsPencilSquare: () => <span>edit-icon</span>,
}));


test("should render user list", () => {
  render(<UserList />);

  expect(screen.getByText("Users")).toBeInTheDocument();
  expect(screen.getByText("Srinivas")).toBeInTheDocument();
});