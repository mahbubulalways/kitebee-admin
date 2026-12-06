interface LabelValueItem<T> {
  label: string;
  value: string;
}

export const formatLabelValueArray = <T extends Record<string, any>>({
  data,
  label,
  value,
}: {
  data: T[];
  label: keyof T;
  value: keyof T;
}): LabelValueItem<T>[] => {
  return data?.map((item) => ({
    label: String(item[label]),
    value: String(item[value]),
  }));
};
