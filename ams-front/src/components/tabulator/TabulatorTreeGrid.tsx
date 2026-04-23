import 'tabulator-tables/dist/css/tabulator.min.css';
import './tabulator-custom.css';
import { useEffect, useRef } from 'react';
import { TabulatorFull as Tabulator, ColumnDefinition, Options } from 'tabulator-tables';
import { statusFormatter, updateStatusCell } from './formatters';

const injectTreeLevelStyles = (fieldName: string): void => {
  const styleId = `tree-level-styles-${fieldName}`;

  const existingStyle = document.getElementById(styleId);
  if (existingStyle) existingStyle.remove();

  const style = document.createElement('style');
  style.id = styleId;
  style.textContent = [0, 1, 2, 3, 4, 5]
    .map(
      (level) => `
    .tabulator-row.tabulator-tree-level-${level} .tabulator-cell[tabulator-field="${fieldName}"] {
      padding-left: calc(var(--tree-base-padding) + var(--tree-level-indent) * ${level}) !important;
    }`,
    )
    .join('');

  document.head.appendChild(style);
};

export interface TabulatorTreeGridProps {
  data: any[];
  columns: ColumnDefinition[];
  options?: Partial<Options>;
  onRowClick?: (row: any) => void;
  onSelectionChanged?: (selectedRows: any[]) => void;
  onCellEdited?: (cell: any) => void;
  onTreeRowExpanded?: (row: any) => void;
  onTreeRowCollapsed?: (row: any) => void;
  onReady?: (tabulator: Tabulator) => void;
  className?: string;
  dataTreeChildField?: string;
  dataTreeChildIndent?: number;
  dataTreeStartExpanded?: boolean | ((row: any) => boolean);
  dataTreeElementColumn?: string | false;
  showStatus?: boolean;
  showRowNum?: boolean;
}

export const TabulatorTreeGrid = ({
  data,
  columns,
  options = {},
  onRowClick,
  onSelectionChanged,
  onCellEdited,
  onTreeRowExpanded,
  onTreeRowCollapsed,
  onReady,
  className = '',
  dataTreeChildField = '_children',
  dataTreeChildIndent = 9,
  dataTreeStartExpanded = false,
  dataTreeElementColumn,
  showStatus = false,
  showRowNum = true,
}: TabulatorTreeGridProps) => {
  const tableRef = useRef<HTMLDivElement>(null);
  const tabulatorInstance = useRef<Tabulator | null>(null);

  useEffect(() => {
    if (!tableRef.current) return;

    if (dataTreeElementColumn) {
      injectTreeLevelStyles(dataTreeElementColumn as string);
    }

    if (tabulatorInstance.current) {
      tabulatorInstance.current.destroy();
    }

    const rowNumColumn: ColumnDefinition = {
      title: 'No.',
      field: 'rowNum',
      width: 60,
      headerHozAlign: 'center' as const,
      hozAlign: 'center' as const,
      headerFilter: false as any,
      formatter: 'rownum',
      headerSort: false,
      download: false,
    };

    const statusColumn: ColumnDefinition = {
      title: 'S',
      field: 'status',
      width: 50,
      minWidth: 50,
      resizable: false,
      headerHozAlign: 'center',
      hozAlign: 'center',
      headerFilter: false as any,
      headerSort: false,
      visible: showStatus,
      formatter: (cell) => {
        const html = statusFormatter(cell);
        if (!html) return '';
        const div = document.createElement('div');
        div.innerHTML = html;
        return div.firstChild as HTMLElement;
      },
    };

    const finalColumns: ColumnDefinition[] = [
      ...(showRowNum ? [rowNumColumn] : []),
      ...(showStatus ? [statusColumn] : []),
      ...columns,
    ];

    const tabulator = new Tabulator(tableRef.current, {
      data,
      columns: finalColumns,
      layout: 'fitColumns',
      height: '100%',
      selectableRows: false,
      resizableColumnFit: true,
      dataTreeFilter: false,
      headerFilterLiveFilterDelay: 600,
      dataTree: true,
      dataTreeChildField,
      dataTreeChildIndent,
      dataTreeStartExpanded,
      dataTreeBranchElement: true,
      ...(dataTreeElementColumn !== undefined && { dataTreeElementColumn }),
      ...options,
      columnDefaults: {
        headerFilter: false,
        ...(options as any)?.columnDefaults,
      },
    });

    if (onTreeRowExpanded) {
      tabulator.on('dataTreeRowExpanded', (row, _level) => {
        onTreeRowExpanded(row);
      });
    }

    if (onTreeRowCollapsed) {
      tabulator.on('dataTreeRowCollapsed', (row, _level) => {
        onTreeRowCollapsed(row);
      });
    }

    if (onRowClick) {
      tabulator.on('rowClick', (_e, row) => {
        onRowClick(row.getData());
      });
    }

    if (onSelectionChanged) {
      tabulator.on('rowSelectionChanged', (_data, rows) => {
        const selectedData = rows.map((row) => row.getData());
        onSelectionChanged(selectedData);
      });
    }

    if (showStatus || onCellEdited) {
      tabulator.on('cellEdited', (cell) => {
        if (showStatus) {
          const value = cell.getValue();
          const oldValue = cell.getOldValue();

          if (oldValue !== value) {
            const row = cell.getRow();
            const rowData = row.getData();

            if (!rowData._isAdding) {
              rowData._isModified = true;
              updateStatusCell(row, true);
            }
          }
        }

        if (onCellEdited) {
          onCellEdited(cell);
        }
      });
    }

    tabulatorInstance.current = tabulator;

    if (onReady) {
      onReady(tabulator);
    }

    return () => {
      if (tabulatorInstance.current) {
        tabulatorInstance.current.destroy();
        tabulatorInstance.current = null;
      }
    };
  }, [
    columns,
    onRowClick,
    onSelectionChanged,
    onCellEdited,
    onTreeRowExpanded,
    onTreeRowCollapsed,
    onReady,
    dataTreeChildField,
    dataTreeChildIndent,
    dataTreeStartExpanded,
    dataTreeElementColumn,
    showStatus,
    showRowNum,
    options,
  ]);

  useEffect(() => {
    if (tabulatorInstance.current && tableRef.current) {
      try {
        tabulatorInstance.current.setData(data);
        requestAnimationFrame(() => {
          if (tabulatorInstance.current && tableRef.current) {
            try {
              tabulatorInstance.current.redraw(true);
            } catch (error) {
              console.warn('Tabulator redraw failed:', error);
            }
          }
        });
      } catch (error) {
        console.warn('Tabulator setData failed:', error);
      }
    }
  }, [data]);

  return <div ref={tableRef} className={`bg-white ${className}`} />;
};
