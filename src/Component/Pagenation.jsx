import React from "react";
import { useSearchParams } from "react-router-dom";

export default function Pagenation() {
  const [searchParam, setSearchParam] = useSearchParams();
  const currentPage = Number(searchParam.get("page")) || 1;
  const itemsPerPage = 5;

  // genetate  20 item with id
  const allitems = Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
  }));
  //   [{id:1},{id:2},{id:3},{id:4},{id:5},6,7,8,9,10,11,12,,,20]

  const totalPage = Math.ceil(allitems.length / itemsPerPage);
  const startind = (currentPage - 1) * itemsPerPage; //5   //10
  const endind = startind + itemsPerPage; //10   //15
  const currentItems = allitems.slice(startind, endind);

  // a=  [1,2,3,4,5,6,7,8,9,10,11,12,,,20]
  //   a.slice(0,6)
  //   math.ceil

  //   4.5--5
  //   4.1--5
  //   4.9--5
  const goTOpage = (pageNum) => {
    if (pageNum >= 1 && pageNum <= totalPage) {
      setSearchParam({ page: pageNum });
    }
  };
  const nextPage = () => {
    if (currentPage < totalPage) {
      goTOpage(currentPage + 1);
    }
  };
  const prevPage = () => {
    if (currentPage > 1) {
      goTOpage(currentPage - 1);
    }
  };
  return (
    <div>
      <h2>pageNation</h2>
      {/* //   [{id:1},{id:2},{id:3},{id:4},{id:5}] */}
      {/* item={id:1} */}
      <div>
        {currentItems.map((item) => (
          <h2 key={item.id}>ID:{item.id}</h2>
        ))}
      </div>
      <div>
        <button onClick={prevPage}>prev</button>
        {Array.from({ length: totalPage }, (_, i) => i + 1).map((pageNum) => (
          <button key={pageNum} onClick={() => goTOpage(pageNum)}>
            {pageNum}
          </button>
        ))}
        <button onClick={nextPage}>next</button>
      </div>
    </div>
  );
}
