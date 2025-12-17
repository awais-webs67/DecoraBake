import { stringify } from 'csv-stringify/sync';

export const exportToCSV = (data: any[], columns: string[]): string => {
  if (data.length === 0) {
    return '';
  }

  const records = data.map(item => {
    const record: any = {};
    columns.forEach(col => {
      record[col] = item[col] !== undefined ? item[col] : '';
    });
    return record;
  });

  return stringify(records, {
    header: true,
    columns: columns
  });
};
