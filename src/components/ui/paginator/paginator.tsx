//import { Paginator as PaginatorPrime, type PaginatorProps, type PaginatorPageChangeEvent as PaginatorPageChangeEventPrime } from 'primereact/paginator';

import { Pagination } from "@heroui/react";
import { useState } from "react";

//export type PaginatorPageChangeEvent = PaginatorPageChangeEventPrime;
export type PaginatorPageChangeEvent = {
    first: number;
    rows: number;
    page: number;
    pageCount: number;
}

interface PaginatorProps {
    className?:string,
    first:number,
    rows:number,
    totalRecords:number,
    rowsPerPageOptions:number[],
    onPageChange:(e:PaginatorPageChangeEvent)=>void,
}

//export const Paginator = (data:PaginatorProps) =>
//export const Paginator = (_data:any) =>
export const Paginator = (_data:PaginatorProps) =>
{
    //return <PaginatorPrime {...data} />
    const [page, setPage] = useState(1);
    const totalPages = Math.ceil(_data.totalRecords / _data.rows);

    const getPageNumbers = () => {
        const pages: (number | "ellipsis")[] = [];
        pages.push(1);
        if (page > 3) {
        pages.push("ellipsis");
        }
        const start = Math.max(2, page - 1);
        const end = Math.min(totalPages - 1, page + 1);
        for (let i = start; i <= end; i++) {
        pages.push(i);
        }
        if (page < totalPages - 2) {
        pages.push("ellipsis");
        }
        pages.push(totalPages);
        return pages;
    };

    return <Pagination className="justify-center">
        <Pagination.Content>
          <Pagination.Item>
            <Pagination.Previous isDisabled={page === 1} onPress={() => {setPage((p) => p - 1), _data.onPageChange({first:(page-2)*_data.rows, rows:_data.rows, page:page-2, pageCount:0})}}>
              <Pagination.PreviousIcon />
              <span>Previous</span>
            </Pagination.Previous>
          </Pagination.Item>
          {getPageNumbers().map((p, i) =>
            p === "ellipsis" ? (
              <Pagination.Item key={`ellipsis-${i}`}>
                <Pagination.Ellipsis />
              </Pagination.Item>
            ) : (
              <Pagination.Item key={p}>
                <Pagination.Link isActive={p === page} onPress={() => {setPage(p), _data.onPageChange({first:(p-1)*_data.rows, rows:_data.rows, page:p-1, pageCount:0})}}>
                  {p}
                </Pagination.Link>
              </Pagination.Item>
            ),
          )}
          <Pagination.Item>
            <Pagination.Next isDisabled={page === totalPages} onPress={() => {setPage((p) => p + 1); _data.onPageChange({first:(page)*_data.rows, rows:_data.rows, page:page, pageCount:0})}}>
              <span>Next</span>
              <Pagination.NextIcon />
            </Pagination.Next>
          </Pagination.Item>
        </Pagination.Content>
      </Pagination>
    //return "";
}