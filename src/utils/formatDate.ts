const formatDate = (
  date: string | Date,
  options?: Intl.DateTimeFormatOptions
): string => {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Invalid date";
  }

  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    ...options,
  }).format(parsedDate);
};

export default formatDate;