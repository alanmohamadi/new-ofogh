"use client";

import { cn } from "../../../lib/cn";
import { useTouchScroll } from "../../../lib/useTouchScroll";

interface TableProps {
  tableRow: any;
  tableCol: any;
  minHeight?: string;
  HeaderPY?: string;
  className?: string;
  theadClassName?: string;
  thClassName?: string;
  rowClassName?: string;
  tdClassName?: string;
}

function Table({
  tableRow,
  tableCol,
  minHeight = "390px",
  HeaderPY,
  className,
  theadClassName,
  thClassName,
  rowClassName,
  tdClassName,
}: TableProps) {
  const { sliderRef, startDragging, onDragging, stopDragging } =
    useTouchScroll();

  return (
    <div className={className ?? "bg-white h-full"}>
      <div
        ref={sliderRef}
        style={{ minHeight }}
        className="overflow-x-auto overflow-y-auto cursor-grab active:cursor-grabbing h-full no-scrollbar pb-2"
        onMouseDown={startDragging}
        onMouseMove={onDragging}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
        onTouchStart={startDragging}
        onTouchMove={onDragging}
        onTouchEnd={stopDragging}
      >
        <table className="min-w-full select-none">
          <thead
            className={cn(
              "sticky top-0 z-10",
              theadClassName ?? "border-b border-brand-500 bg-white",
            )}
          >
            <tr className="px-6">
              {tableCol.map((col: any, index: number) => (
                <th
                  key={String(col.key)}
                  className={cn(
                    thClassName ??
                    cn("text-base font-bold text-sky-800 px-2", HeaderPY ?? "py-3"),
                    col.width,
                    !thClassName && index === 0 && "pr-3",
                    !thClassName && index === 6 && "pl-3",
                  )}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white">
            {tableRow?.length === 0 ? (
              <tr>
                <td
                  colSpan={tableCol.length}
                  className="py-6 text-center text-gray-500 h-72 text-lg"
                >
                  موردی یافت نشد.
                </td>
              </tr>
            ) : (
              tableRow?.map((row: any, idx: number) => (
                <tr
                  key={idx}
                  className={cn(
                    rowClassName ?? "px-1 odd:bg-neutral-50 border-b border-neutral-200",
                    row._rowClassName,
                  )}
                >
                  {tableCol.map((col: any, index: number) => (
                    <td
                      key={String(col.key)}
                      className={cn(
                        tdClassName ?? "py-3.5 font-medium px-2 text-nowrap",
                        !tdClassName && index === 0 && "pr-3",
                        col.className,
                      )}
                    >
                      {col.render ? col.render(row, idx) : row[col.key]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Table;