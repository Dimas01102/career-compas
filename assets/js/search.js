const SearchFilter = {
  /**
   * @param {Object} opts
   * @param {string} opts.inputSelector - text search input
   * @param {string} opts.chipGroupSelector - container of .chip filter buttons
   * @param {Function} opts.onChange - called with { query, filter }
   */
  wire({ inputSelector, chipGroupSelector, onChange }) {
    const input = document.querySelector(inputSelector);
    const chipGroup = document.querySelector(chipGroupSelector);
    const state = { query: '', filter: 'all' };

    if (input) {
      input.addEventListener('input', debounce(() => {
        state.query = input.value.trim().toLowerCase();
        onChange(state);
      }, 150));
    }
    if (chipGroup) {
      chipGroup.querySelectorAll('.chip').forEach((chip) => {
        chip.addEventListener('click', () => {
          chipGroup.querySelectorAll('.chip').forEach((c) => c.classList.remove('is-active'));
          chip.classList.add('is-active');
          state.filter = chip.dataset.filter;
          onChange(state);
        });
      });
    }
    onChange(state);
    return state;
  },

  matchesText(haystack, query) {
    if (!query) return true;
    return haystack.toLowerCase().includes(query);
  },
};
