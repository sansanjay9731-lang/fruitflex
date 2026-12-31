/* ══════════════════════════════════════════════════════════════════════
   FruitFlex Interactive Box Builder (React 18 + Context Global Store)
   - Task 2.1: Fetch Dynamic Menu from Products table (/products.json)
               & group into Standard, Exotic, Salads
   - Task 2.2: Lite Box (max 500g) vs Regular Box (max 1000g) with strict
               weight limit enforcement
   - Task 2.3: Quantity (+/-) counter for portions/grams & instant live pricing
══════════════════════════════════════════════════════════════════════ */
(function () {
  const { createContext, useContext, useReducer, useEffect, useState, useMemo, createElement: h } = React;

  const BOX_LIMITS = {
    lite: { id: 'lite', name: 'Lite Box', maxGrams: 500, baseDesc: 'Max 500g · Light Morning Ritual' },
    regular: { id: 'regular', name: 'Regular Box', maxGrams: 1000, baseDesc: 'Max 1000g · Full Meal / Family Share' }
  };

  const CATEGORY_META = {
    Standard: {
      title: 'Standard Fruits',
      subtitle: 'Everyday fresh-cut staples · Apples, Papaya, Guava, Watermelon & Melons',
      banner: 'images/categories/cat-standard.jpg'
    },
    Exotic: {
      title: 'Exotic Superfruits',
      subtitle: 'Antioxidant-rich imports · Dragon Fruit, Kiwi, Pomegranate & Grapes',
      banner: 'images/categories/cat-exotic.jpg'
    },
    Salads: {
      title: 'Homemade Salads & Veg',
      subtitle: 'Protein-packed sprouts, rajma, chickpeas, broccoli & crisp greens',
      banner: 'images/categories/cat-salads.jpg'
    }
  };

  const CATEGORIES = ['All', 'Standard', 'Exotic', 'Salads'];

  // ── Global Store (React Context + Reducer) ──
  const BoxBuilderContext = createContext(null);

  const initialState = {
    boxSize: 'lite', // 'lite' (500g) | 'regular' (1000g)
    items: {},       // { [productId]: { product, portions } }
    products: [],
    loading: true,
    error: null,
    warning: null
  };

  function calcTotals(items) {
    let totalGrams = 0;
    let subtotal = 0;
    let totalCalories = 0;
    let totalProtein = 0;
    let totalPortions = 0;

    Object.values(items).forEach(({ product, portions }) => {
      if (portions > 0) {
        totalGrams += product.portionGrams * portions;
        subtotal += product.pricePerPortion * portions;
        totalCalories += (product.calories || 0) * portions;
        totalProtein += (product.protein || 0) * portions;
        totalPortions += portions;
      }
    });

    return {
      totalGrams,
      subtotal,
      totalCalories: Math.round(totalCalories),
      totalProtein: Math.round(totalProtein * 10) / 10,
      totalPortions
    };
  }

  function boxReducer(state, action) {
    switch (action.type) {
      case 'SET_PRODUCTS':
        return { ...state, products: action.payload, loading: false, error: null };

      case 'SET_ERROR':
        return { ...state, loading: false, error: action.payload };

      case 'SET_BOX_SIZE': {
        const nextSize = action.payload;
        const maxGrams = BOX_LIMITS[nextSize].maxGrams;
        const { totalGrams } = calcTotals(state.items);

        if (totalGrams > maxGrams) {
          return {
            ...state,
            warning: `Your current selection is ${totalGrams}g, which exceeds the ${BOX_LIMITS[nextSize].name} (${maxGrams}g) limit. Remove ${totalGrams - maxGrams}g or click "Trim to ${maxGrams}g".`
          };
        }
        return { ...state, boxSize: nextSize, warning: null };
      }

      case 'TRIM_TO_LITE': {
        const maxGrams = BOX_LIMITS.lite.maxGrams;
        const nextItems = {};
        let runningGrams = 0;

        for (const entry of Object.values(state.items)) {
          const { product, portions } = entry;
          let allowedPortions = 0;
          for (let p = 0; p < portions; p++) {
            if (runningGrams + product.portionGrams <= maxGrams) {
              runningGrams += product.portionGrams;
              allowedPortions++;
            }
          }
          if (allowedPortions > 0) {
            nextItems[product.id] = { product, portions: allowedPortions };
          }
        }
        return { ...state, boxSize: 'lite', items: nextItems, warning: null };
      }

      case 'ADD_PORTION': {
        const product = action.payload;
        const maxGrams = BOX_LIMITS[state.boxSize].maxGrams;
        const { totalGrams } = calcTotals(state.items);

        if (totalGrams + product.portionGrams > maxGrams) {
          return {
            ...state,
            warning: `Cannot add ${product.name} (${product.portionGrams}g) — exceeds ${BOX_LIMITS[state.boxSize].name} ${maxGrams}g limit!`
          };
        }

        const existing = state.items[product.id];
        const nextPortions = existing ? existing.portions + 1 : 1;
        return {
          ...state,
          warning: null,
          items: {
            ...state.items,
            [product.id]: { product, portions: nextPortions }
          }
        };
      }

      case 'REMOVE_PORTION': {
        const productId = action.payload;
        const existing = state.items[productId];
        if (!existing) return state;

        const nextItems = { ...state.items };
        if (existing.portions <= 1) {
          delete nextItems[productId];
        } else {
          nextItems[productId] = { ...existing, portions: existing.portions - 1 };
        }
        return { ...state, warning: null, items: nextItems };
      }

      case 'CLEAR_BOX':
        return { ...state, items: {}, warning: null };

      case 'CLEAR_WARNING':
        return { ...state, warning: null };

      default:
        return state;
    }
  }

  function BoxBuilderProvider({ children }) {
    const [state, dispatch] = useReducer(boxReducer, initialState);

    useEffect(() => {
      let active = true;
      fetch('/products.json')
        .then((res) => {
          if (!res.ok) throw new Error('Failed to fetch Products table');
          return res.json();
        })
        .then((data) => {
          if (active) dispatch({ type: 'SET_PRODUCTS', payload: data });
        })
        .catch((err) => {
          if (active) dispatch({ type: 'SET_ERROR', payload: err.message });
        });
      return () => { active = false; };
    }, []);

    const totals = useMemo(() => calcTotals(state.items), [state.items]);
    const maxGrams = BOX_LIMITS[state.boxSize].maxGrams;

    const value = {
      ...state,
      totals,
      maxGrams,
      boxConfig: BOX_LIMITS[state.boxSize],
      setBoxSize: (size) => dispatch({ type: 'SET_BOX_SIZE', payload: size }),
      trimToLite: () => dispatch({ type: 'TRIM_TO_LITE' }),
      addPortion: (product) => dispatch({ type: 'ADD_PORTION', payload: product }),
      removePortion: (id) => dispatch({ type: 'REMOVE_PORTION', payload: id }),
      clearBox: () => dispatch({ type: 'CLEAR_BOX' }),
      clearWarning: () => dispatch({ type: 'CLEAR_WARNING' })
    };

    return h(BoxBuilderContext.Provider, { value }, children);
  }

  function useBoxBuilder() {
    return useContext(BoxBuilderContext);
  }

  // ── Custom Brand SVG Icons ──
  function IconBox({ isRegular }) {
    return h('svg', { viewBox: '0 0 28 28', width: 22, height: 22, fill: 'none', style: { flexShrink: 0 } },
      h('rect', { x: 2, y: 4, width: 24, height: 20, rx: 5, fill: '#164A36', stroke: '#D7E7A8', strokeWidth: 1.5 }),
      h('rect', { x: 5, y: 7, width: 5.5, height: 6.5, rx: 1.5, fill: '#F78B56' }),
      h('rect', { x: 11.5, y: 7, width: 5.5, height: 6.5, rx: 1.5, fill: '#D7E7A8' }),
      h('rect', { x: 18, y: 7, width: 5, height: 6.5, rx: 1.5, fill: '#FFF7E7' }),
      h('rect', { x: 5, y: 15, width: isRegular ? 11.5 : 18, height: 6, rx: 1.5, fill: '#9DD4B2' }),
      isRegular ? h('rect', { x: 18, y: 15, width: 5, height: 6, rx: 1.5, fill: '#F78B56' }) : null
    );
  }

  // ── Product Item Card ──
  function BuilderProductCard({ product }) {
    const { items, totals, maxGrams, addPortion, removePortion } = useBoxBuilder();
    const entry = items[product.id];
    const portions = entry ? entry.portions : 0;
    const canAdd = totals.totalGrams + product.portionGrams <= maxGrams;

    return h('div', { className: 'bb-product-card' + (portions > 0 ? ' selected' : '') },
      h('div', { className: 'bb-card-img-wrap' },
        h('img', { src: product.image, alt: product.name, loading: 'lazy' }),
        h('span', { className: 'bb-cat-pill' }, product.category),
        h('span', { className: 'bb-weight-pill' }, `${product.portionGrams}g / portion`)
      ),
      h('div', { className: 'bb-card-body' },
        h('div', { className: 'bb-card-title' }, product.name),
        h('div', { className: 'bb-card-desc' }, product.description),
        h('div', { className: 'bb-card-macros' },
          `${product.calories} kcal · ${product.protein}g protein`
        ),
        h('div', { className: 'bb-card-footer' },
          h('div', { className: 'bb-price-block' },
            h('span', { className: 'bb-price' }, `₹${product.pricePerPortion}`),
            portions > 0
              ? h('span', { className: 'bb-grams-selected' }, `${portions * product.portionGrams}g added`)
              : h('span', { className: 'bb-per-portion' }, `per ${product.portionGrams}g`)
          ),
          portions > 0
            ? h('div', { className: 'qty-stepper' },
                h('button', {
                  type: 'button',
                  className: 'qty-btn',
                  onClick: () => removePortion(product.id),
                  'aria-label': `Remove ${product.name}`
                }, '−'),
                h('span', { className: 'qty-count' }, portions),
                h('button', {
                  type: 'button',
                  className: 'qty-btn' + (!canAdd ? ' disabled' : ''),
                  disabled: !canAdd,
                  onClick: () => addPortion(product),
                  title: canAdd ? `Add ${product.portionGrams}g` : `Max ${maxGrams}g limit reached`,
                  'aria-label': `Add ${product.name}`
                }, '+')
              )
            : h('button', {
                type: 'button',
                className: 'add-to-cart-btn' + (!canAdd ? ' disabled' : ''),
                disabled: !canAdd,
                onClick: () => addPortion(product)
              }, canAdd ? `Add +` : `Max ${maxGrams}g`)
        )
      )
    );
  }

  // ── Main Interactive Box Builder Component ──
  function CustomBoxBuilder() {
    const {
      boxSize,
      items,
      products,
      loading,
      error,
      warning,
      totals,
      maxGrams,
      setBoxSize,
      trimToLite,
      clearBox,
      clearWarning
    } = useBoxBuilder();

    const [activeCategory, setActiveCategory] = useState('All');

    const groupedProducts = useMemo(() => {
      const groups = { Standard: [], Exotic: [], Salads: [] };
      products.forEach((p) => {
        if (groups[p.category]) groups[p.category].push(p);
      });
      return groups;
    }, [products]);

    const visibleGroups = useMemo(() => {
      if (activeCategory === 'All') {
        return ['Standard', 'Exotic', 'Salads'].map((cat) => ({
          category: cat,
          list: groupedProducts[cat] || []
        }));
      }
      return [{ category: activeCategory, list: groupedProducts[activeCategory] || [] }];
    }, [activeCategory, groupedProducts]);

    const weightPct = Math.min(100, Math.round((totals.totalGrams / maxGrams) * 100));
    const remainingGrams = Math.max(0, maxGrams - totals.totalGrams);

    const handleAddCustomBoxToCart = () => {
      if (totals.totalPortions === 0) return;
      const summaryNames = Object.values(items)
        .map(({ product, portions }) => `${portions}× ${product.name} (${portions * product.portionGrams}g)`)
        .join(', ');

      if (typeof window.addCustomBoxToCart === 'function') {
        window.addCustomBoxToCart({
          id: `custom-${boxSize}-${Date.now()}`,
          name: `Custom ${BOX_LIMITS[boxSize].name} (${totals.totalGrams}g)`,
          summary: summaryNames,
          price: totals.subtotal,
          grams: totals.totalGrams,
          image: 'images/box-regular-1.jpg'
        });
      }
      clearBox();
    };

    return h('div', { className: 'bb-container' },
      // Top Header & Box Size Toggle
      h('div', { className: 'bb-top-bar' },
        h('div', { className: 'bb-heading-col' },
          h('div', { className: 'section-eyebrow-text' }, 'Task 2 · Live Interactive Builder'),
          h('h2', { className: 'section-title' }, 'Build Your Own Morning Box'),
          h('p', { className: 'bb-subtitle' },
            'Select Standard, Exotic & Salad portions. Prices and weights update live.'
          )
        ),

        // Lite vs Regular Toggle
        h('div', { className: 'bb-size-toggle', role: 'group', 'aria-label': 'Box Size Selection' },
          h('button', {
            type: 'button',
            className: 'bb-size-btn' + (boxSize === 'lite' ? ' active' : ''),
            onClick: () => setBoxSize('lite')
          },
            h(IconBox, { isRegular: false }),
            h('div', { className: 'bb-size-meta' },
              h('span', { className: 'bb-size-name' }, 'Lite Box'),
              h('span', { className: 'bb-size-cap' }, 'Max 500g')
            )
          ),
          h('button', {
            type: 'button',
            className: 'bb-size-btn' + (boxSize === 'regular' ? ' active' : ''),
            onClick: () => setBoxSize('regular')
          },
            h(IconBox, { isRegular: true }),
            h('div', { className: 'bb-size-meta' },
              h('span', { className: 'bb-size-name' }, 'Regular Box'),
              h('span', { className: 'bb-size-cap' }, 'Max 1000g')
            )
          )
        )
      ),

      // Live Weight & Subtotal Sticky Status Strip
      h('div', { className: 'bb-live-meter-card' },
        h('div', { className: 'bb-meter-info' },
          h('div', { className: 'bb-meter-row' },
            h('span', { className: 'bb-meter-label' },
              `${BOX_LIMITS[boxSize].name} Weight: `,
              h('strong', null, `${totals.totalGrams}g / ${maxGrams}g`)
            ),
            h('span', { className: 'bb-meter-rem' + (remainingGrams === 0 ? ' full' : '') },
              remainingGrams === 0 ? 'Box Full (Max Reached)' : `${remainingGrams}g remaining`
            )
          ),
          h('div', { className: 'bb-progress-track' },
            h('div', {
              className: 'bb-progress-fill' + (weightPct >= 90 ? ' near-max' : ''),
              style: { width: `${weightPct}%` }
            })
          )
        ),

        h('div', { className: 'bb-live-checkout' },
          h('div', { className: 'bb-subtotal-box' },
            h('span', { className: 'bb-sub-label' }, 'Live Subtotal'),
            h('span', { className: 'bb-sub-amount', id: 'bbLiveSubtotal' }, `₹${totals.subtotal}`)
          ),
          h('button', {
            type: 'button',
            className: 'cta-secondary bb-add-box-btn',
            disabled: totals.totalPortions === 0,
            onClick: handleAddCustomBoxToCart
          }, totals.totalPortions === 0 ? 'Pick Items Below' : `Add Box (${totals.totalGrams}g) →`)
        )
      ),

      // Weight Limit Warning Banner
      warning ? h('div', { className: 'bb-warning-banner', role: 'alert' },
        h('span', null, warning),
        h('div', { className: 'bb-warning-actions' },
          totals.totalGrams > 500 && boxSize === 'regular'
            ? h('button', { type: 'button', className: 'bb-trim-btn', onClick: trimToLite }, 'Trim to 500g')
            : null,
          h('button', { type: 'button', className: 'bb-dismiss-btn', onClick: clearWarning }, '✕')
        )
      ) : null,

      // Category Filter Tabs (Standard, Exotic, Salads)
      h('div', { className: 'filter-tabs-wrapper', style: { marginBottom: '22px' } },
        CATEGORIES.map((cat) =>
          h('button', {
            key: cat,
            type: 'button',
            className: 'filter-tab' + (activeCategory === cat ? ' active' : ''),
            onClick: () => setActiveCategory(cat)
          }, cat === 'All' ? 'All Categories' : `${cat} (${(groupedProducts[cat] || []).length})`)
        )
      ),

      // Loading / Error / Grouped Menu Grid
      loading ? h('div', { className: 'bb-loading' }, 'Loading fresh products from menu...') :
      error ? h('div', { className: 'bb-error' }, `Could not load menu: ${error}`) :
      h('div', { className: 'bb-groups-stack' },
        visibleGroups.map(({ category, list }) => {
          const meta = CATEGORY_META[category] || {};
          return h('div', { key: category, className: 'bb-category-group' },
            h('div', { className: 'bb-cat-banner' },
              h('img', { src: meta.banner, alt: meta.title || category, className: 'bb-cat-banner-img', loading: 'lazy' }),
              h('div', { className: 'bb-cat-banner-overlay' },
                h('div', null,
                  h('h3', { className: 'bb-cat-banner-title' }, meta.title || category),
                  h('p', { className: 'bb-cat-banner-sub' }, meta.subtitle || '')
                ),
                h('span', { className: 'bb-group-count-pill' }, `${list.length} items`)
              )
            ),
            h('div', { className: 'bb-products-grid' },
              list.map((product) => h(BuilderProductCard, { key: product.id, product }))
            )
          );
        })
      )
    );
  }

  // Mount React Builder into #customBoxBuilderRoot
  function mountBuilder() {
    const rootEl = document.getElementById('customBoxBuilderRoot');
    if (!rootEl) return;
    const root = ReactDOM.createRoot(rootEl);
    root.render(h(BoxBuilderProvider, null, h(CustomBoxBuilder)));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountBuilder);
  } else {
    mountBuilder();
  }
})();
