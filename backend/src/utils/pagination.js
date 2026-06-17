const toPositiveInteger = (value, fallback) => {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
};

const getPagination = (query) => {
  const currentPage = toPositiveInteger(query.page, 1);
  const limit = Math.min(toPositiveInteger(query.limit, 10), 100);
  const offset = (currentPage - 1) * limit;

  return { currentPage, limit, offset };
};

const buildPaginationMeta = ({ currentPage, limit, totalRecords }) => {
  const totalPages = Math.max(Math.ceil(totalRecords / limit), 1);

  return {
    currentPage,
    totalPages,
    totalRecords,
    hasNext: currentPage < totalPages,
    hasPrevious: currentPage > 1
  };
};

module.exports = { getPagination, buildPaginationMeta };
