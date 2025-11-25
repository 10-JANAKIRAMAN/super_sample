import React from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchPosts, fetchUsers, Post, User } from "../services/api";
import {
  ColumnDef,
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
  SortingState,
} from "@tanstack/react-table";
import { TableSkeleton } from "../Components/skeleton";
import "./posts.css";

export default function Posts() {
  const { data: posts = [], isLoading: loadingPosts } = useQuery<Post[], Error>({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });

  const { data: users = [] } = useQuery<User[], Error>({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });

  const columns = React.useMemo<ColumnDef<Post>[]>(
    () => [
      { accessorKey: "id", header: "ID" },
      { accessorKey: "title", header: "Title" },
      {
        accessorKey: "userId",
        header: "Author",
        cell: (info) => {
          const id = info.getValue() as number;
          const u = users.find((x: any) => x.id === id);
          return u ? u.name : `#${id}`;
        },
      },
      {
        accessorFn: (row) => (row.body.length > 80 ? row.body.slice(0, 80) + "…" : row.body),
        id: "excerpt",
        header: "Excerpt",
      },
    ],
    [users]
  );

  const [pageIndex, setPageIndex] = React.useState(0);
  const pageSize = 10;
  const paged = React.useMemo(
    () => posts.slice(pageIndex * pageSize, (pageIndex + 1) * pageSize),
    [posts, pageIndex]
  );

  const [sorting, setSorting] = React.useState<SortingState>([]);

  const table = useReactTable({
    data: paged,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  const totalPages = Math.max(1, Math.ceil(posts.length / pageSize));

  return (
    <section className="page">
      <h1 className="page-title">Posts</h1>

      {loadingPosts ? (
        <TableSkeleton rows={6} />
      ) : (
        <>
          <div className="table-wrap">
            <table className="table">
              <thead>
                {table.getHeaderGroups().map((hg) => (
                  <tr key={hg.id}>
                    {hg.headers.map((h) => (
                      <th key={h.id}>
                        <div
                          onClick={h.column.getToggleSortingHandler()}
                          style={{ cursor: h.column.getCanSort() ? "pointer" : "default", userSelect: "none" }}
                        >
                          {flexRender(h.column.columnDef.header, h.getContext())}
                          {h.column.getIsSorted() ? (h.column.getIsSorted() === "asc" ? " ▲" : " ▼") : null}
                        </div>
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>

              <tbody>
                {table.getRowModel().rows.map((row) => (
                  <tr key={row.id}>
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pagination">
            <button className="btn" onClick={() => setPageIndex(0)} disabled={pageIndex === 0}>
              {"<<"}
            </button>
            <button className="btn" onClick={() => setPageIndex((p) => Math.max(0, p - 1))} disabled={pageIndex === 0}>
              {"<"}
            </button>

            <span className="muted">
              Page {pageIndex + 1} of {totalPages}
            </span>

            <button
              className="btn"
              onClick={() => setPageIndex((p) => Math.min(totalPages - 1, p + 1))}
              disabled={pageIndex >= totalPages - 1}
            >
              {">"}
            </button>
            <button
              className="btn"
              onClick={() => setPageIndex(totalPages - 1)}
              disabled={pageIndex >= totalPages - 1}
            >
              {">>"}
            </button>
          </div>
        </>
      )}
    </section>
  );
}
