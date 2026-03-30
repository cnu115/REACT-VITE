import { Form } from "react-bootstrap";
type Props = {
    searchText: string;
    setSearchText: (val: string) => void
}
function UserSearch({setSearchText, searchText}: Props) {

  const handleInputChange = (e:React.ChangeEvent<HTMLInputElement>) => {
        setSearchText(e.target.value);
  }

  return (
    <Form.Control data-testid="search-input" type="text" value={searchText} onChange={handleInputChange} placeholder="Please search here..." />
  );
}

export default UserSearch;