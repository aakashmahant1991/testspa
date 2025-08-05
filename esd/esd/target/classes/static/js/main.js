

function paginateTable(data, tableId, paginationId, rowsPerPage = 10) {
  const tableBody = document.querySelector(`#${tableId} tbody`);
  const pagination = document.getElementById(paginationId);

  let currentPage = 1;
  const pageCount = Math.ceil(data.length / rowsPerPage);

  function renderTable() {
    const start = (currentPage - 1) * rowsPerPage;
    const pageData = data.slice(start, start + rowsPerPage);

    tableBody.innerHTML = '';
    pageData.forEach(row => {
      const tr = document.createElement('tr');
      Object.values(row).forEach(val => {
        const td = document.createElement('td');
        td.textContent = val;
        tr.appendChild(td);
      });
      tableBody.appendChild(tr);
    });
  }

  function renderPagination() {
    pagination.innerHTML = '';
    for (let i = 1; i <= pageCount; i++) {
      const btn = document.createElement('button');
      btn.textContent = i;
      btn.className = 'btn btn-outline-primary me-1';
      if (i === currentPage) btn.classList.add('active');
      btn.addEventListener('click', () => {
        currentPage = i;
        renderTable();
        renderPagination();
      });
      pagination.appendChild(btn);
    }
  }

  renderTable();
  renderPagination();
}


window.addEventListener('DOMContentLoaded', async () => {
  const user = await checkAuth();
  if (!user) {
    window.location.href = 'login.html';
  } else {
    handleRouting();
    setupLogout();
  }
});

function setupLogout() {
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', async (e) => {
      e.preventDefault();
      await fetch('/esd/logout', {
        method: 'POST',
        credentials: 'include'
      });
      window.location.href = 'login.html';
    });
  }
}
