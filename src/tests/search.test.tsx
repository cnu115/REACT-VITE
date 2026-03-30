import { render, screen } from "@testing-library/react"
import UserSearch from "../users/Search"
import userEvent from "@testing-library/user-event";

test("search component", async () => {
    const mockSetSearchText = jest.fn();
    render(
        <UserSearch
            setSearchText={mockSetSearchText}
            searchText={""}
        />);

    const input = screen.getByTestId("search-input");

    await userEvent.type(input, "cnu");

    expect(mockSetSearchText).toHaveBeenCalled();
})