// Okafor Household Budget Application Logic

(function() {
  // Load state from localStorage or initial BUDGET_DATA
  let state = window.BUDGET_DATA;
  const saved = localStorage.getItem('okafor_budget_state_v1');
  if (saved) {
    try {
      state = JSON.parse(saved);
    } catch(e) {
      console.error("Failed to load saved state", e);
    }
  }

  function saveState() {
    localStorage.setItem('okafor_budget_state_v1', JSON.stringify(state));
    recomputeActuals();
  }

  function recomputeActuals() {
    // Recompute category actuals from expense transactions
    state.categories.forEach(cat => cat.actual = 0);
    state.transactions.forEach(t => {
      if (t.type === 'expense') {
        const cat = state.categories.find(c => c.id === t.category);
        if (cat) {
          cat.actual += Number(t.amount);
        }
      }
    });
  }

  function formatMoney(amount) {
    return '$' + Number(amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  // Router
  function router() {
    const hash = window.location.hash || '#/dashboard';
    const route = hash.replace('#/', '').split('/')[0] || 'dashboard';

    // Update active nav
    document.querySelectorAll('#main-nav a').forEach(a => {
      if (a.getAttribute('data-route') === route) {
        a.classList.add('active');
      } else {
        a.classList.remove('active');
      }
    });

    const app = document.getElementById('app');
    app.innerHTML = '';

    recomputeActuals();

    switch(route) {
      case 'dashboard':
        app.innerHTML = renderDashboard();
        initDashboardEvents();
        break;
      case 'transactions':
        app.innerHTML = renderTransactions();
        initTransactionsEvents();
        break;
      case 'budgets':
        app.innerHTML = renderBudgets();
        initBudgetsEvents();
        break;
      case 'bills':
        app.innerHTML = renderBills();
        initBillsEvents();
        break;
      case 'goals':
        app.innerHTML = renderGoals();
        initGoalsEvents();
        break;
      case 'reports':
        app.innerHTML = renderReports();
        initReportsEvents();
        break;
      default:
        app.innerHTML = renderDashboard();
        initDashboardEvents();
    }
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', router);
  window.addEventListener('DOMContentLoaded', () => {
    recomputeActuals();
    if (!window.location.hash) {
      window.location.hash = '#/dashboard';
    } else {
      router();
    }
  });

  // --- Calculations ---
  function getTotalSpent() {
    return state.categories.reduce((acc, c) => acc + Number(c.actual), 0);
  }

  function getTotalPlanned() {
    return state.categories.reduce((acc, c) => acc + Number(c.planned), 0);
  }

  function getLeftUnassigned() {
    return state.income.total - getTotalSpent() - state.transfers.total;
  }

  // --- Views ---

  function renderDashboard() {
    const totalSpent = getTotalSpent();
    const leftUnassigned = getLeftUnassigned();
    const unpaidBills = state.bills.filter(b => b.status !== 'paid');
    const overdueBills = state.bills.filter(b => b.status === 'overdue');
    const overBudgetCats = state.categories.filter(c => c.actual > c.planned);

    return `
      <div class="dashboard-view">
        ${overdueBills.length > 0 || unpaidBills.length > 0 ? `
          <div class="alert alert-warning">
            <span>⚠️ <strong>Attention:</strong> You have ${overdueBills.length} overdue bill(s) and ${unpaidBills.length} unpaid bill(s) totaling ${formatMoney(unpaidBills.reduce((s, b) => s + b.amount, 0))}. <a href="#/bills" style="color: inherit; font-weight: bold; text-decoration: underline;">Review Bills</a></span>
          </div>
        ` : ''}

        ${overBudgetCats.length > 0 ? `
          <div class="alert alert-danger">
            <span>🚨 <strong>Budget Alert:</strong> 1 category over budget — <strong>${overBudgetCats[0].name}</strong> is over planned budget by ${formatMoney(overBudgetCats[0].actual - overBudgetCats[0].planned)}.</span>
          </div>
        ` : ''}

        <div class="grid-4">
          <div class="stat-card teal">
            <div class="stat-label">Total Income</div>
            <div class="stat-value">${formatMoney(state.income.total)}</div>
            <div class="stat-sub">Amina ($3.8k) + Chidi ($1.6k)</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Total Spent</div>
            <div class="stat-value">${formatMoney(totalSpent)}</div>
            <div class="stat-sub">Across 11 categories</div>
          </div>
          <div class="stat-card navy">
            <div class="stat-label">Savings Transfers</div>
            <div class="stat-value">${formatMoney(state.transfers.total)}</div>
            <div class="stat-sub">Emergency & Holiday</div>
          </div>
          <div class="stat-card" style="border-left: 4px solid var(--teal);">
            <div class="stat-label">Left Unassigned</div>
            <div class="stat-value" style="color: var(--teal);">${formatMoney(leftUnassigned)}</div>
            <div class="stat-sub">Ready to allocate or save</div>
          </div>
        </div>

        <div class="grid-2">
          <div class="card">
            <h3 class="serif-title" style="margin-bottom: 1rem; color: var(--navy); font-size: 1.25rem;">November Spending Health</h3>
            <div style="display: flex; flex-direction: column; gap: 0.85rem;">
              ${state.categories.map(cat => {
                const pct = Math.min(Math.round((cat.actual / cat.planned) * 100), 100);
                const isOver = cat.actual > cat.planned;
                return `
                  <div>
                    <div style="display: flex; justify-content: space-between; font-size: 0.9rem; font-weight: 500; margin-bottom: 0.2rem;">
                      <span>${cat.name}</span>
                      <span style="${isOver ? 'color: var(--danger); font-weight: bold;' : ''}">${formatMoney(cat.actual)} / ${formatMoney(cat.planned)} (${Math.round((cat.actual/cat.planned)*100)}%)</span>
                    </div>
                    <div class="progress-bar-container">
                      <div class="progress-bar ${isOver ? 'danger' : (pct > 85 ? 'amber' : '')}" style="width: ${pct}%; background-color: ${cat.color};"></div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <div>
            <div class="card">
              <h3 class="serif-title" style="margin-bottom: 1rem; color: var(--navy); font-size: 1.25rem;">Upcoming & Unpaid Bills</h3>
              <table>
                <thead>
                  <tr>
                    <th>Bill Name</th>
                    <th>Due Date</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  ${state.bills.map(b => `
                    <tr>
                      <td>${b.name}</td>
                      <td>${b.dueDate}</td>
                      <td><strong>${formatMoney(b.amount)}</strong></td>
                      <td><span class="badge badge-${b.status}">${b.status}</span></td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
              <div style="margin-top: 1rem;">
                <a href="#/bills" class="btn" style="display: inline-block; text-decoration: none; text-align: center;">Manage All Bills</a>
              </div>
            </div>

            <div class="card">
              <h3 class="serif-title" style="margin-bottom: 1rem; color: var(--navy); font-size: 1.25rem;">Savings Goals Progress</h3>
              ${state.goals.map(g => {
                const pct = Math.min(Math.round((g.current / g.target) * 100), 100);
                return `
                  <div style="margin-bottom: 1rem;">
                    <div style="display: flex; justify-content: space-between; font-size: 0.9rem; font-weight: 500; margin-bottom: 0.2rem;">
                      <span>${g.name}</span>
                      <span>${formatMoney(g.current)} / ${formatMoney(g.target)} (${pct}%)</span>
                    </div>
                    <div class="progress-bar-container">
                      <div class="progress-bar" style="width: ${pct}%; background-color: ${g.color};"></div>
                    </div>
                  </div>
                `;
              }).join('')}
              <div style="margin-top: 1rem;">
                <a href="#/goals" class="btn btn-secondary" style="display: inline-block; text-decoration: none; text-align: center; color: var(--navy);">View Goals & Details</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function initDashboardEvents() {}

  function renderTransactions() {
    const catOptions = state.categories.map(c => `<option value="${c.id}">${c.name}</option>`).join('');

    return `
      <div class="transactions-view">
        <div class="card">
          <h2 class="serif-title" style="color: var(--navy); margin-bottom: 1rem;">Add New Transaction</h2>
          <form id="add-tx-form">
            <div class="form-row">
              <div class="form-group">
                <label>Date</label>
                <input type="date" id="tx-date" value="2026-11-28" required>
              </div>
              <div class="form-group">
                <label>Description</label>
                <input type="text" id="tx-desc" placeholder="e.g., Grocery restock" required>
              </div>
              <div class="form-group">
                <label>Category</label>
                <select id="tx-cat">
                  <option value="income">Income</option>
                  <option value="transfer">Savings Transfer</option>
                  ${catOptions}
                </select>
              </div>
              <div class="form-group">
                <label>Amount ($)</label>
                <input type="number" step="0.01" id="tx-amount" placeholder="0.00" required>
              </div>
              <div class="form-group">
                <label>Type</label>
                <select id="tx-type">
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                  <option value="transfer">Transfer</option>
                </select>
              </div>
            </div>
            <button type="submit" class="btn">Add Transaction</button>
          </form>
        </div>

        <div class="card">
          <h2 class="serif-title" style="color: var(--navy); margin-bottom: 1rem;">November 2026 Ledger (${state.transactions.length} entries)</h2>
          
          <div class="filters-bar">
            <div>
              <label>Search Description</label>
              <input type="text" id="filter-search" placeholder="Search transactions...">
            </div>
            <div>
              <label>Filter Category</label>
              <select id="filter-cat">
                <option value="all">All Categories</option>
                <option value="income">Income</option>
                <option value="transfer">Transfer</option>
                ${state.categories.map(c => `<option value="${c.id}">${c.name}</option>`).join('')}
              </select>
            </div>
            <div>
              <label>Filter Type</label>
              <select id="filter-type">
                <option value="all">All Types</option>
                <option value="expense">Expense</option>
                <option value="income">Income</option>
                <option value="transfer">Transfer</option>
              </select>
            </div>
          </div>

          <div style="overflow-x: auto;">
            <table id="tx-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Description</th>
                  <th>Category</th>
                  <th>Type</th>
                  <th>Amount</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody id="tx-tbody">
                ${renderTransactionsTableRows(state.transactions)}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  function renderTransactionsTableRows(txs) {
    if (txs.length === 0) {
      return `<tr><td colspan="6" style="text-align: center; color: var(--text-muted);">No transactions match your filters.</td></tr>`;
    }
    return txs.map(t => {
      const catObj = state.categories.find(c => c.id === t.category);
      const catName = catObj ? catObj.name : (t.category.charAt(0).toUpperCase() + t.category.slice(1));
      return `
        <tr>
          <td>${t.date}</td>
          <td><strong>${t.desc}</strong></td>
          <td>${catName}</td>
          <td><span class="badge badge-${t.type}">${t.type}</span></td>
          <td style="font-weight: 600; color: ${t.type === 'income' ? 'var(--teal)' : 'var(--navy)'};">${t.type === 'income' ? '+' : '-'}${formatMoney(t.amount)}</td>
          <td><button class="btn btn-danger" style="padding: 0.25rem 0.5rem; font-size: 0.8rem;" data-id="${t.id}">Delete</button></td>
        </tr>
      `;
    }).join('');
  }

  function initTransactionsEvents() {
    const form = document.getElementById('add-tx-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const date = document.getElementById('tx-date').value;
        const desc = document.getElementById('tx-desc').value.trim();
        const category = document.getElementById('tx-cat').value;
        const amount = parseFloat(document.getElementById('tx-amount').value);
        const type = document.getElementById('tx-type').value;

        if (!desc || isNaN(amount) || amount <= 0) return;

        const newTx = {
          id: 't_' + Date.now(),
          date,
          desc,
          category,
          amount,
          type
        };

        state.transactions.unshift(newTx);
        if (type === 'income') {
          state.income.total += amount;
          state.income.sources.push({ name: desc, amount, date });
        } else if (type === 'transfer') {
          state.transfers.total += amount;
          state.transfers.items.push({ name: desc, amount, date });
        }

        saveState();
        router();
      });
    }

    // Filters
    const searchInput = document.getElementById('filter-search');
    const catSelect = document.getElementById('filter-cat');
    const typeSelect = document.getElementById('filter-type');

    function applyFilters() {
      const search = searchInput.value.toLowerCase();
      const cat = catSelect.value;
      const type = typeSelect.value;

      const filtered = state.transactions.filter(t => {
        const matchSearch = t.desc.toLowerCase().includes(search);
        const matchCat = cat === 'all' || t.category === cat;
        const matchType = type === 'all' || t.type === type;
        return matchSearch && matchCat && matchType;
      });

      document.getElementById('tx-tbody').innerHTML = renderTransactionsTableRows(filtered);
      attachDeleteEvents();
    }

    if (searchInput) searchInput.addEventListener('input', applyFilters);
    if (catSelect) catSelect.addEventListener('change', applyFilters);
    if (typeSelect) typeSelect.addEventListener('change', applyFilters);

    attachDeleteEvents();
  }

  function attachDeleteEvents() {
    document.querySelectorAll('#tx-tbody .btn-danger').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.getAttribute('data-id');
        const index = state.transactions.findIndex(t => t.id === id);
        if (index !== -1) {
          const removed = state.transactions.splice(index, 1)[0];
          if (removed.type === 'income') {
            state.income.total -= removed.amount;
          } else if (removed.type === 'transfer') {
            state.transfers.total -= removed.amount;
          }
          saveState();
          router();
        }
      });
    });
  }

  function renderBudgets() {
    const totalPlanned = getTotalPlanned();
    const totalActual = getTotalSpent();

    return `
      <div class="budgets-view">
        <div class="card">
          <h2 class="serif-title" style="color: var(--navy); margin-bottom: 0.5rem;">November Budget Planner</h2>
          <p style="color: var(--text-muted); margin-bottom: 1.5rem;">Edit planned monthly budgets per category and click Save to update your financial plan.</p>
          
          <div style="display: flex; gap: 2rem; margin-bottom: 1.5rem; background: #f8fafc; padding: 1rem; border-radius: 6px;">
            <div><strong>Total Income:</strong> ${formatMoney(state.income.total)}</div>
            <div><strong>Total Planned Budget:</strong> ${formatMoney(totalPlanned)}</div>
            <div><strong>Total Actual Spent:</strong> ${formatMoney(totalActual)}</div>
          </div>

          <form id="budgets-form">
            <div style="overflow-x: auto;">
              <table>
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Planned Budget ($)</th>
                    <th>Actual Spent ($)</th>
                    <th>Difference / Status</th>
                  </tr>
                </thead>
                <tbody>
                  ${state.categories.map(cat => {
                    const diff = cat.planned - cat.actual;
                    const isOver = cat.actual > cat.planned;
                    return `
                      <tr>
                        <td><strong>${cat.name}</strong></td>
                        <td>
                          <input type="number" step="1" name="planned_${cat.id}" value="${cat.planned}" style="max-width: 140px;" required>
                        </td>
                        <td>${formatMoney(cat.actual)}</td>
                        <td>
                          <span style="color: ${isOver ? 'var(--danger)' : 'var(--success)'}; font-weight: 600;">
                            ${isOver ? 'Over by ' + formatMoney(cat.actual - cat.planned) : 'Under by ' + formatMoney(diff)}
                          </span>
                        </td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>
            <div style="margin-top: 1.5rem;">
              <button type="submit" class="btn">Save Budget Changes</button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  function initBudgetsEvents() {
    const form = document.getElementById('budgets-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        state.categories.forEach(cat => {
          const input = form.querySelector(`input[name="planned_${cat.id}"]`);
          if (input) {
            cat.planned = parseFloat(input.value) || 0;
          }
        });
        saveState();
        alert('Budget plan updated successfully!');
        router();
      });
    }
  }

  function renderBills() {
    const unpaidTotal = state.bills.filter(b => b.status !== 'paid').reduce((s, b) => s + b.amount, 0);

    return `
      <div class="bills-view">
        <div class="card">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
            <div>
              <h2 class="serif-title" style="color: var(--navy);">November & December Bills</h2>
              <p style="color: var(--text-muted); font-size: 0.9rem;">Marking a bill as paid automatically records a transaction in your ledger.</p>
            </div>
            <div style="text-align: right;">
              <div style="font-size: 0.85rem; color: var(--text-muted);">Unpaid Total</div>
              <div style="font-size: 1.25rem; font-weight: 700; color: var(--danger);">${formatMoney(unpaidTotal)}</div>
            </div>
          </div>

          <div style="overflow-x: auto;">
            <table>
              <thead>
                <tr>
                  <th>Bill Name</th>
                  <th>Category</th>
                  <th>Due Date</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody id="bills-tbody">
                ${state.bills.map(b => `
                  <tr>
                    <td><strong>${b.name}</strong></td>
                    <td>${b.category.charAt(0).toUpperCase() + b.category.slice(1)}</td>
                    <td>${b.dueDate}</td>
                    <td><strong>${formatMoney(b.amount)}</strong></td>
                    <td><span class="badge badge-${b.status}">${b.status}</span></td>
                    <td>
                      ${b.status !== 'paid' ? `
                        <button class="btn btn-teal mark-paid-btn" style="padding: 0.25rem 0.75rem; font-size: 0.8rem;" data-id="${b.id}">Mark Paid</button>
                      ` : `
                        <span style="color: var(--success); font-size: 0.85rem; font-weight: 600;">✓ Paid</span>
                      `}
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  function initBillsEvents() {
    document.querySelectorAll('.mark-paid-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.getAttribute('data-id');
        const bill = state.bills.find(b => b.id === id);
        if (bill && bill.status !== 'paid') {
          bill.status = 'paid';

          // Add transaction to ledger
          const newTx = {
            id: 't_bill_' + Date.now(),
            date: new Date().toISOString().split('T')[0],
            desc: `Bill Payment: ${bill.name}`,
            category: bill.category,
            amount: bill.amount,
            type: 'expense'
          };
          state.transactions.unshift(newTx);

          saveState();
          router();
        }
      });
    });
  }

  function renderGoals() {
    return `
      <div class="goals-view">
        <div class="card">
          <h2 class="serif-title" style="color: var(--navy); margin-bottom: 0.5rem;">Household Savings Goals</h2>
          <p style="color: var(--text-muted); margin-bottom: 1.5rem;">Track progress toward major family financial milestones for 2026.</p>

          <div class="grid-2">
            ${state.goals.map(g => {
              const pct = Math.min(Math.round((g.current / g.target) * 100), 100);
              const left = g.target - g.current;
              return `
                <div class="card" style="border-left: 6px solid ${g.color}; margin-bottom: 0;">
                  <h3 class="serif-title" style="color: var(--navy); margin-bottom: 0.5rem;">${g.name}</h3>
                  <div style="font-size: 1.5rem; font-weight: 700; color: var(--navy); margin-bottom: 0.5rem;">
                    ${formatMoney(g.current)} <span style="font-size: 1rem; color: var(--text-muted); font-weight: normal;">of ${formatMoney(g.target)}</span>
                  </div>
                  <div class="progress-bar-container" style="height: 14px;">
                    <div class="progress-bar" style="width: ${pct}%; background-color: ${g.color};"></div>
                  </div>
                  <div style="display: flex; justify-content: space-between; font-size: 0.85rem; color: var(--text-muted); margin-top: 0.5rem;">
                    <span>${pct}% Completed</span>
                    <span>${formatMoney(left)} remaining</span>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function initGoalsEvents() {}

  function renderReports() {
    const totalSpent = getTotalSpent();
    const history = state.history;
    const avgSpent = history.reduce((s, h) => s + h.spent, 0) / history.length;

    // 50/30/20 calculations
    // Needs: housing, groceries, transport, utilities, health, kids
    const needsCats = ['housing', 'groceries', 'transport', 'utilities', 'health', 'kids'];
    const needsSpent = state.categories.filter(c => needsCats.includes(c.id)).reduce((s, c) => s + c.actual, 0);
    const needsPct = Math.round((needsSpent / state.income.total) * 100);

    // Wants: dining, leisure, subscriptions, clothing, misc
    const wantsCats = ['dining', 'leisure', 'subscriptions', 'clothing', 'misc'];
    const wantsSpent = state.categories.filter(c => wantsCats.includes(c.id)).reduce((s, c) => s + c.actual, 0);
    const wantsPct = Math.round((wantsSpent / state.income.total) * 100);

    const savingsPct = Math.round((state.transfers.total / state.income.total) * 100);
    const unassignedPct = Math.round((getLeftUnassigned() / state.income.total) * 100);

    return `
      <div class="reports-view">
        <div class="card">
          <h2 class="serif-title" style="color: var(--navy); margin-bottom: 0.5rem;">November Financial Report & Insights</h2>
          <p style="color: var(--text-muted); margin-bottom: 1.5rem;">Historical 6-month trends, spending analysis, subscriptions audit, and 50/30/20 budget adherence.</p>

          <div class="grid-3" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1.25rem; margin-bottom: 1.5rem;">
            <div class="stat-card">
              <div class="stat-label">6-Month Average Spent</div>
              <div class="stat-value">${formatMoney(avgSpent)}</div>
              <div class="stat-sub">Jun 2026 – Nov 2026</div>
            </div>
            <div class="stat-card teal">
              <div class="stat-label">Biggest Spending Category</div>
              <div class="stat-value">Housing</div>
              <div class="stat-sub">${formatMoney(1650.00)} (39.1% of spend)</div>
            </div>
            <div class="stat-card" style="border-left: 4px solid var(--amber);">
              <div class="stat-label">Categories Over Budget</div>
              <div class="stat-value">1 Category</div>
              <div class="stat-sub">Dining out (over by $18.50)</div>
            </div>
          </div>

          <div class="card" style="background: #f8fafc; margin-bottom: 1.5rem;">
            <h3 class="serif-title" style="color: var(--navy); margin-bottom: 1rem;">6-Month Spending History (Jun – Nov 2026)</h3>
            <div style="display: flex; align-items: flex-end; gap: 1rem; height: 180px; padding: 1rem 0 0 0; border-bottom: 2px solid var(--sand-border);">
              ${history.map(h => {
                const max = 5500;
                const heightPct = Math.round((h.spent / max) * 100);
                const isCurrent = h.month.startsWith('Nov');
                return `
                  <div style="flex: 1; display: flex; flex-direction: column; align-items: center; height: 100%; justify-content: flex-end;">
                    <span style="font-size: 0.75rem; font-weight: 600; margin-bottom: 0.25rem; color: ${isCurrent ? 'var(--teal)' : 'var(--text-muted)'};">${formatMoney(h.spent)}</span>
                    <div style="width: 100%; max-width: 50px; background-color: ${isCurrent ? 'var(--teal)' : 'var(--navy)'}; height: ${heightPct}%; border-radius: 4px 4px 0 0;"></div>
                    <span style="font-size: 0.8rem; margin-top: 0.5rem; font-weight: ${isCurrent ? 'bold' : 'normal'};">${h.month.split(' ')[0]}</span>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <div class="card" style="background: #f8fafc; margin-bottom: 1.5rem;">
            <h3 class="serif-title" style="color: var(--navy); margin-bottom: 1rem;">Subscriptions Audit ($86.95 / mo — $1,043.40 / yr)</h3>
            <div style="overflow-x: auto;">
              <table>
                <thead>
                  <tr>
                    <th>Subscription Name</th>
                    <th>Monthly Cost</th>
                    <th>Annualized Cost</th>
                    <th>Billing Cycle</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>GymApp Fitness</strong></td>
                    <td>$19.99</td>
                    <td>$239.88</td>
                    <td>Monthly</td>
                  </tr>
                  <tr>
                    <td><strong>StreamBox Video</strong></td>
                    <td>$15.99</td>
                    <td>$191.88</td>
                    <td>Monthly</td>
                  </tr>
                  <tr>
                    <td><strong>NewsDaily Digital</strong></td>
                    <td>$13.04</td>
                    <td>$156.48</td>
                    <td>Monthly</td>
                  </tr>
                  <tr>
                    <td><strong>MusicPlus Family</strong></td>
                    <td>$12.99</td>
                    <td>$155.88</td>
                    <td>Monthly</td>
                  </tr>
                  <tr>
                    <td><strong>CloudDrive Storage</strong></td>
                    <td>$9.99</td>
                    <td>$119.88</td>
                    <td>Monthly</td>
                  </tr>
                  <tr>
                    <td><strong>PhotoCloud Backup</strong></td>
                    <td>$14.95</td>
                    <td>$179.40</td>
                    <td>Monthly</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="card" style="background: #f8fafc;">
            <h3 class="serif-title" style="color: var(--navy); margin-bottom: 0.5rem;">50 / 30 / 20 Budget Rule Checker</h3>
            <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 1rem;">Compare your actual allocation against the classic 50% Needs, 30% Wants, 20% Savings framework. Use sliders to test target adjustments.</p>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-bottom: 1.5rem;">
              <div style="background: white; padding: 1rem; border-radius: 6px; border: 1px solid var(--sand-border);">
                <div style="font-size: 0.85rem; color: var(--text-muted); font-weight: 600;">NEEDS (Target: <span id="target-needs-lbl">50</span>%)</div>
                <div style="font-size: 1.5rem; font-weight: 700; color: var(--navy); margin: 0.25rem 0;">${needsPct}% <span style="font-size: 0.85rem; font-weight: normal; color: var(--text-muted);">(${formatMoney(needsSpent)})</span></div>
                <div class="progress-bar-container"><div class="progress-bar" style="width: ${Math.min(needsPct, 100)}%;"></div></div>
              </div>
              <div style="background: white; padding: 1rem; border-radius: 6px; border: 1px solid var(--sand-border);">
                <div style="font-size: 0.85rem; color: var(--text-muted); font-weight: 600;">WANTS (Target: <span id="target-wants-lbl">30</span>%)</div>
                <div style="font-size: 1.5rem; font-weight: 700; color: var(--navy); margin: 0.25rem 0;">${wantsPct}% <span style="font-size: 0.85rem; font-weight: normal; color: var(--text-muted);">(${formatMoney(wantsSpent)})</span></div>
                <div class="progress-bar-container"><div class="progress-bar amber" style="width: ${Math.min(wantsPct, 100)}%;"></div></div>
              </div>
              <div style="background: white; padding: 1rem; border-radius: 6px; border: 1px solid var(--sand-border);">
                <div style="font-size: 0.85rem; color: var(--text-muted); font-weight: 600;">SAVINGS (Target: <span id="target-savings-lbl">20</span>%)</div>
                <div style="font-size: 1.5rem; font-weight: 700; color: var(--navy); margin: 0.25rem 0;">${savingsPct + unassignedPct}% <span style="font-size: 0.85rem; font-weight: normal; color: var(--text-muted);">(${formatMoney(state.transfers.total + getLeftUnassigned())})</span></div>
                <div class="progress-bar-container"><div class="progress-bar" style="width: ${Math.min(savingsPct + unassignedPct, 100)}%; background-color: var(--teal);"></div></div>
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label>Adjust Needs Target Slider: <span id="slider-needs-val">50</span>%</label>
                <input type="range" id="slider-needs" min="30" max="70" value="50">
              </div>
              <div class="form-group">
                <label>Adjust Wants Target Slider: <span id="slider-wants-val">30</span>%</label>
                <input type="range" id="slider-wants" min="10" max="50" value="30">
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function initReportsEvents() {
    const sliderNeeds = document.getElementById('slider-needs');
    const sliderWants = document.getElementById('slider-wants');

    if (sliderNeeds) {
      sliderNeeds.addEventListener('input', (e) => {
        const val = e.target.value;
        document.getElementById('slider-needs-val').textContent = val;
        document.getElementById('target-needs-lbl').textContent = val;
      });
    }

    if (sliderWants) {
      sliderWants.addEventListener('input', (e) => {
        const val = e.target.value;
        document.getElementById('slider-wants-val').textContent = val;
        document.getElementById('target-wants-lbl').textContent = val;
      });
    }
  }

})();
