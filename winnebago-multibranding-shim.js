(() => {
  /* Winnebago multi-branding — brand assignment shim (group-based)
     Reads data-c13y-context-user-groups on <html>, writes data-c13y-context-brand.
     Added by Terence Zeng (terence.zeng@staffbase.com) 2026-12-22 per ADR-0055.
     Delete once Studio assigns brands natively — the CSS keyed on data-c13y-context-brand stays as is.
     Precedence if a user is in more than one Multi-Branding group: top-to-bottom order of BRAND_GROUPS. */

  var DEFAULT_BRAND = 'industries'; // Winnebago Industries — users in no Multi-Branding group

  var BRAND_GROUPS = {
    'barletta':     ['6ad8df190d463c0e92465185'],
    'chris-craft':  ['6ad8df2f39463e20b892f3e4'],
    'lithionics':   ['6ad8df56e1c31a37a31b4a10'],
    'grand-design': ['6ad8df438054486dd0e8668c'],
    'newmar':       ['6ad8df6839463e20b892f7c1'],
    'towables':     ['6ad8df900d463c0e924658d2'],
    'motorhomes':   ['6ad8df7b8054486dd0e86a52']
  };

  var html = document.documentElement;

  function syncBrand() {
    var raw = html.getAttribute('data-c13y-context-user-groups') || '';
    var userGroups = raw.split(/\s+/).filter(Boolean);
    var brand = DEFAULT_BRAND;

    var brands = Object.keys(BRAND_GROUPS);
    for (var i = 0; i < brands.length; i++) {
      var ids = BRAND_GROUPS[brands[i]];
      for (var j = 0; j < ids.length; j++) {
        if (userGroups.indexOf(ids[j]) !== -1) { brand = brands[i]; break; }
      }
      if (brand !== DEFAULT_BRAND) break;
    }

    if (html.getAttribute('data-c13y-context-brand') !== brand) {
      html.setAttribute('data-c13y-context-brand', brand);
    }
  }

  new MutationObserver(syncBrand).observe(html, {
    attributeFilter: ['data-c13y-context-user-groups']
  });
  syncBrand();
})();
