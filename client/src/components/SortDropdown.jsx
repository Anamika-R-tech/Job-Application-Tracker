function SortDropdown({ sortBy, setSortBy }) {
  return (
    <select
      value={sortBy}
      onChange={(e) => setSortBy(e.target.value)}
      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 focus:border-blue-500 focus:outline-none"
    >
      <option value="">Sort By</option>
      <option value="company">Company Name</option>
      <option value="status">Status</option>
      <option value="latest">Latest Added</option>
    </select>
  );
}

export default SortDropdown;