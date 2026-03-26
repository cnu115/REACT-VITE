import { useState } from 'react';
import Pagination from 'react-bootstrap/Pagination';

type Props ={
    page: number,
    setPage: (page: number) => void,
    total: number,
    limit: number,
}
function CommonPagination({page, setPage, total, limit}: Props) {

    const totalPages = Math.ceil(total / limit);
    // console.log('totalPages', totalPages)

    const pages = Array.from({ length: totalPages }, (_, i) => i+1);
    // console.log('pages', pages)

    const handlePage = (page: number) => {
        setPage(page)
    }

    const handlePrev = () => {
        let prePage = page - 1;
        if (prePage <= 0) {
            prePage = 1;
        }
        setPage(prePage);
    }

    const handleNext = () => {
        let prePage = page + 1;
        if (prePage >= pages.length) {
            prePage = pages.length;
        }
        setPage(prePage);
    }

    return (
        <Pagination>
            {/* <Pagination.First /> */}
            <Pagination.Prev onClick={handlePrev} />
            {pages.map((item, index) => {
                return <Pagination.Item key={index} onClick={() => handlePage(item)} active={item === page ? true : false}>{item}</Pagination.Item>
            })}
            {/* <Pagination.Item active>{1}</Pagination.Item> */}
            {/* <Pagination.Ellipsis /> */}

            {/* <Pagination.Item>{10}</Pagination.Item>
      <Pagination.Item>{11}</Pagination.Item>
      <Pagination.Item>{12}</Pagination.Item>
      <Pagination.Item>{13}</Pagination.Item>
      <Pagination.Item disabled>{14}</Pagination.Item> */}

            {/* <Pagination.Ellipsis />
            <Pagination.Item>{20}</Pagination.Item>
            <Pagination.Next /> */}
            <Pagination.Last onClick={handleNext}/>
        </Pagination>
    );
}

export default CommonPagination;