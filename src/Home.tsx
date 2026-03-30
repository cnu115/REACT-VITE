import { useSelector } from "react-redux";

const Home = () => {
    const { token } = useSelector((state: any) => state);
    console.log('token', token);
    return (
        <div>
            Home
        </div>
    )
}

export default Home;