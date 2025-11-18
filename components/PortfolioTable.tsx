'use client';

import React, { useMemo } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  ColumnDef,
  SortingState,
  getSortedRowModel,
} from '@tanstack/react-table';
import { PortfolioHolding } from '@/types';
import { formatCurrency, formatPercent, getGainLossColor } from '@/utils/calculations';

interface PortfolioTableProps {
  holdings: PortfolioHolding[];
}

export default function PortfolioTable({ holdings }: PortfolioTableProps) {
  const [sorting, setSorting] = React.useState<SortingState>([]);

  const columns = useMemo<ColumnDef<PortfolioHolding>[]>(
    () => [
      {
        accessorKey: 'particulars',
        header: 'Particulars',
        cell: (info) => (
          <div className="font-medium text-white">
            {info.getValue() as string}
          </div>
        ),
      },
      {
        accessorKey: 'exchange',
        header: 'NSE/BSE',
        cell: (info) => (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-400 text-black">
            {info.getValue() as string}
          </span>
        ),
      },
      {
        accessorKey: 'purchasePrice',
        header: 'Purchase Price',
        cell: (info) => formatCurrency(info.getValue() as number),
      },
      {
        accessorKey: 'quantity',
        header: 'Qty',
        cell: (info) => (info.getValue() as number).toLocaleString('en-IN'),
      },
      {
        accessorKey: 'investment',
        header: 'Investment',
        cell: (info) => (
          <div className="font-semibold text-white">
            {formatCurrency(info.getValue() as number)}
          </div>
        ),
      },
      {
        accessorKey: 'portfolioPercent',
        header: 'Portfolio %',
        cell: (info) => {
          const value = info.getValue() as number;
          return (
            <div className="text-sm text-gray-300">
              {value.toFixed(2)}%
            </div>
          );
        },
      },
      {
        accessorKey: 'cmp',
        header: 'CMP',
        cell: (info) => (
          <div className="font-medium text-yellow-400">
            {formatCurrency(info.getValue() as number)}
          </div>
        ),
      },
      {
        accessorKey: 'presentValue',
        header: 'Present Value',
        cell: (info) => (
          <div className="font-semibold text-white">
            {formatCurrency(info.getValue() as number)}
          </div>
        ),
      },
      {
        accessorKey: 'gainLoss',
        header: 'Gain/Loss',
        cell: (info) => {
          const value = info.getValue() as number;
          const row = info.row.original;
          return (
            <div className="space-y-1">
              <div className={`font-bold ${getGainLossColor(value)}`}>
                {formatCurrency(value)}
              </div>
              <div className={`text-sm ${getGainLossColor(value)}`}>
                {formatPercent(row.gainLossPercent)}
              </div>
            </div>
          );
        },
      },
      {
        accessorKey: 'peRatio',
        header: 'P/E Ratio',
        cell: (info) => {
          const value = info.getValue() as number | null;
          return (
            <div className="text-sm text-yellow-300">
              {value !== null ? value.toFixed(2) : 'N/A'}
            </div>
          );
        },
      },
      {
        accessorKey: 'latestEarnings',
        header: 'Latest Earnings',
        cell: (info) => {
          const value = info.getValue() as string | null;
          return (
            <div className="text-sm text-yellow-300">
              {value || 'N/A'}
            </div>
          );
        },
      },
    ],
    []
  );

  const table = useReactTable({
    data: holdings,
    columns,
    state: {
      sorting,
    },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <div className="overflow-x-auto shadow-md rounded-lg border-2 border-yellow-400">
      <table className="min-w-full divide-y divide-yellow-400">
        <thead className="bg-black">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  onClick={header.column.getToggleSortingHandler()}
                  className="px-6 py-3 text-left text-xs font-medium text-yellow-400 uppercase tracking-wider cursor-pointer hover:bg-gray-800 transition-colors"
                >
                  <div className="flex items-center space-x-1">
                    <span>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </span>
                    {header.column.getIsSorted() && (
                      <span className="text-yellow-400">
                        {header.column.getIsSorted() === 'asc' ? '↑' : '↓'}
                      </span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody className="bg-gray-900 divide-y divide-yellow-400 divide-opacity-30">
          {table.getRowModel().rows.map((row) => (
            <tr 
              key={row.id} 
              className="hover:bg-gray-800 transition-colors"
            >
              {row.getVisibleCells().map((cell) => (
                <td
                  key={cell.id}
                  className="px-6 py-4 whitespace-nowrap text-sm text-yellow-100"
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
