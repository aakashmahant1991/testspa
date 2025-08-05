function loadProduct() {
  const data = Array.from({ length: 32 }, (_, i) => ({
    id: i + 1,
    username: `product${i + 1}`,
    email: `user${i + 1}@example.com`
  }));
  alert(data.length);
  paginateTable(data, 'paginationTable', 'paginationProducts');
}
loadProduct();