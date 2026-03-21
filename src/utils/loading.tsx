import Spinner from 'react-bootstrap/Spinner';

function LoadingSpinner({ loading }: { loading: boolean }) {
    return <>
        {loading && <div className='text-center'><Spinner  animation="border" /></div>}
    </>;
}

export default LoadingSpinner;