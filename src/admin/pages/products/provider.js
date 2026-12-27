import { useState, useEffect, useCallback } from "react";
import generateContext from "../../utils/generate-context";
import { toaster } from "../../components/alert";
import { confirmDialog } from "../../components/confirm-modal";
import { getPage, updatePageSection } from "../../api/pages";
import { getProducts, createProduct, updateProduct, deleteProduct } from "../../api/products";
import {
  PRODUCTS_BANNER_INITIALS,
  PRODUCTS_SECTION_INITIALS,
  PRODUCTS_INQUIRY_INITIALS,
  PRODUCTS_CATALOG_INITIALS,
  PRODUCTS_MESSAGES,
  FN_PRODUCTS,
  getBlankProduct,
  PRODUCT_EDITOR_TABS,
} from "./helper";
import { slugify } from "../../hooks/use-slugify";

const useProvider = () => {
  const [rawProductsPage, setRawProductsPage] = useState(null);
  const [banner, setBanner] = useState(PRODUCTS_BANNER_INITIALS);
  const [trustStrip, setTrustStrip] = useState([]);
  const [productsSection, setProductsSection] = useState(PRODUCTS_SECTION_INITIALS);
  const [inquiry, setInquiry] = useState(PRODUCTS_INQUIRY_INITIALS);
  const [catalog, setCatalog] = useState(PRODUCTS_CATALOG_INITIALS);
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [openAccordion, setOpenAccordion] = useState("products-banner");
  const [activeModal, setActiveModal] = useState(null);
  const [activeProductTab, setActiveProductTab] = useState(PRODUCT_EDITOR_TABS[0].id);
  const [currentProduct, setCurrentProduct] = useState(getBlankProduct());
  const [isEditing, setIsEditing] = useState(false);
  const [editingProductId, setEditingProductId] = useState(null);
  const [activeSections, setActiveSections] = useState({
    "products-banner": true,
    "products-trust-strip": true,
    "products-grid": true,
    "products-inquiry": true,
    "products-catalog": true,
    seo: true,
  });

  const loadData = useCallback(async () => {
    try {
      setIsLoading(true);
      const [pageRes, listRes] = await Promise.all([getPage("products"), getProducts()]);
      const page = pageRes?.data || null;
      const rawList = Array.isArray(listRes?.data?.data) ? listRes.data.data : [];
      // Same order the website uses: sort_order asc, then id.
      const sortedProducts = [...rawList].sort(
        (a, b) => (Number(a.sort_order) || 0) - (Number(b.sort_order) || 0) || (Number(a.id) || 0) - (Number(b.id) || 0),
      );
      setProducts(sortedProducts);

      if (page) {
        setRawProductsPage(page);

        if (page.banner) {
          setBanner({
            ...PRODUCTS_BANNER_INITIALS,
            ...page.banner,
            bgImage: page.banner.bg_img || page.banner.bgImage || "",
            bg_img: page.banner.bg_img || page.banner.bgImage || "",
          });
        }

        if (page.trust_strip) {
          setTrustStrip(
            Array.isArray(page.trust_strip.items) ? page.trust_strip.items : [],
          );
        }

        if (page.products) {
          setProductsSection({
            tag_title: page.products.tag_title || "",
            title_dark: page.products.title_dark || "",
            title_light: page.products.title_light || "",
            desc: page.products.desc || "",
          });
        }

        if (page.inquiry) {
          setInquiry({
            ...PRODUCTS_INQUIRY_INITIALS,
            ...page.inquiry,
          });
        }

        if (page.catalog) {
          setCatalog({
            ...PRODUCTS_CATALOG_INITIALS,
            ...page.catalog,
          });
        }

        if (page.sectionStatus) {
          setActiveSections((prev) => ({
            ...prev,
            "products-banner": page.sectionStatus.banner !== false,
            "products-trust-strip": page.sectionStatus.trust_strip !== false,
            "products-grid": page.sectionStatus.products !== false,
            "products-inquiry": page.sectionStatus.inquiry !== false,
            "products-catalog": page.sectionStatus.catalog !== false,
          }));
        }
      }
    } catch {
      toaster.error(PRODUCTS_MESSAGES.LOAD_ERROR);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const isSectionActive = (key) => activeSections[key] !== false;

  const toggleAccordion = (key) => {
    setOpenAccordion((prev) => (prev === key ? null : key));
  };

  const toggleSectionStatus = async (key, label) => {
    const nextState = !activeSections[key];
    setActiveSections((prev) => ({ ...prev, [key]: nextState }));

    const serverKeyMap = {
      "products-banner": "banner",
      "products-trust-strip": "trust_strip",
      "products-grid": "products",
      "products-inquiry": "inquiry",
      "products-catalog": "catalog",
    };
    const serverKey = serverKeyMap[key] || key;

    try {
      await updatePageSection({ page_key: "products", section: "sectionStatus", data: { [serverKey]: nextState } });
      toaster.success(
        "Section Status Updated",
        PRODUCTS_MESSAGES.SECTION_STATUS_SUCCESS(label, nextState),
      );
    } catch {
      toaster.error(PRODUCTS_MESSAGES.SECTION_STATUS_ERROR);
    }
  };

  const updateBanner = async (values) => {
    try {
      setIsSaving(true);
      const payload = {
        ...values,
        bg_img: values.bg_img || values.bgImage || "",
        bgImage: values.bg_img || values.bgImage || "",
      };
      await updatePageSection({ page_key: "products", section: "banner", data: payload });
      setBanner(payload);
      setActiveModal(null);
      toaster.success(
        PRODUCTS_MESSAGES.BANNER_SUCCESS_TITLE,
        PRODUCTS_MESSAGES.BANNER_SUCCESS_DESC,
      );
      await loadData();
    } catch {
      toaster.error(PRODUCTS_MESSAGES.BANNER_ERROR);
    } finally {
      setIsSaving(false);
    }
  };

  const updateTrustStrip = async (items) => {
    try {
      setIsSaving(true);
      const payload = {
        ...(rawProductsPage?.trust_strip || {}),
        items,
      };
      await updatePageSection({ page_key: "products", section: "trust_strip", data: payload });
      setTrustStrip(items);
      setActiveModal(null);
      toaster.success(
        PRODUCTS_MESSAGES.TRUST_STRIP_SUCCESS_TITLE,
        PRODUCTS_MESSAGES.TRUST_STRIP_SUCCESS_DESC,
      );
      await loadData();
    } catch {
      toaster.error(PRODUCTS_MESSAGES.TRUST_STRIP_ERROR);
    } finally {
      setIsSaving(false);
    }
  };

  const updateSectionHeader = async (values) => {
    try {
      setIsSaving(true);
      const payload = {
        ...(rawProductsPage?.products || {}),
        ...values,
      };
      await updatePageSection({ page_key: "products", section: "products", data: payload });
      setProductsSection(values);
      setActiveModal(null);
      toaster.success(
        PRODUCTS_MESSAGES.HEADER_SUCCESS_TITLE,
        PRODUCTS_MESSAGES.HEADER_SUCCESS_DESC,
      );
      await loadData();
    } catch {
      toaster.error(PRODUCTS_MESSAGES.HEADER_ERROR);
    } finally {
      setIsSaving(false);
    }
  };

  const updateInquiry = async (values) => {
    try {
      setIsSaving(true);
      await updatePageSection({ page_key: "products", section: "inquiry", data: values });
      setInquiry(values);
      setActiveModal(null);
      toaster.success(
        PRODUCTS_MESSAGES.INQUIRY_SUCCESS_TITLE,
        PRODUCTS_MESSAGES.INQUIRY_SUCCESS_DESC,
      );
      await loadData();
    } catch {
      toaster.error(PRODUCTS_MESSAGES.INQUIRY_ERROR);
    } finally {
      setIsSaving(false);
    }
  };

  const updateCatalog = async (values) => {
    try {
      setIsSaving(true);
      await updatePageSection({ page_key: "products", section: "catalog", data: values });
      setCatalog(values);
      setActiveModal(null);
      toaster.success(
        PRODUCTS_MESSAGES.CATALOG_SUCCESS_TITLE,
        PRODUCTS_MESSAGES.CATALOG_SUCCESS_DESC,
      );
      await loadData();
    } catch {
      toaster.error(PRODUCTS_MESSAGES.CATALOG_ERROR);
    } finally {
      setIsSaving(false);
    }
  };

  const updateSeo = async (values) => {
    try {
      setIsSaving(true);
      await updatePageSection({ page_key: "products", section: "seo", data: values });
      setRawProductsPage((prev) => ({
        ...(prev || {}),
        seo: values,
      }));
      toaster.success("Products & Services SEO metadata updated successfully.");
      setActiveModal(null);
    } catch {
      toaster.error("Failed to update products SEO metadata.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleOpenAddProduct = () => {
    setIsEditing(false);
    setEditingProductId(null);
    setCurrentProduct(getBlankProduct());
    setActiveProductTab(PRODUCT_EDITOR_TABS[0].id);
    setActiveModal("product-editor");
  };

  const handleOpenEditProduct = (prod) => {
    setIsEditing(true);
    setEditingProductId(prod?.id || prod?.slug_url);
    setCurrentProduct(FN_PRODUCTS(prod));
    setActiveProductTab(PRODUCT_EDITOR_TABS[0].id);
    setActiveModal("product-editor");
  };

  const handleCloseEditor = () => {
    setActiveModal(null);
    setEditingProductId(null);
    setActiveProductTab(PRODUCT_EDITOR_TABS[0].id);
  };

  const handleSaveProduct = async (productData) => {
    try {
      setIsSaving(true);
      const targetSlug = slugify(productData.slug_url || productData.title);
      const { id: _draftId, ...normalized } = FN_PRODUCTS({
        ...productData,
        slug_url: targetSlug,
      });
      const card = {
        ...normalized,
        faqs: (normalized.faqs || []).filter(
          (f) => String(f?.question || f?.q || "").trim() || String(f?.answer || f?.a || "").trim(),
        ),
        specifications: (normalized.specifications || []).filter(
          (s) => String(s?.label || "").trim() || String(s?.value || "").trim(),
        ),
      };

      if (isEditing) {
        await updateProduct({ id: editingProductId || productData.id, ...card });
      } else {
        await createProduct(card);
      }
      setActiveModal(null);
      setEditingProductId(null);
      toaster.success(
        PRODUCTS_MESSAGES.PRODUCT_SAVED_TITLE(!isEditing),
        PRODUCTS_MESSAGES.PRODUCT_SAVED_DESC(productData.title),
      );
      await loadData();
    } catch (err) {
      toaster.error(err?.response?.data?.error || PRODUCTS_MESSAGES.PRODUCT_SAVE_ERROR);
    } finally {
      setIsSaving(false);
    }
  };

  // Saves sort_order = position for every product whose stored value differs.
  const handleUpdateProductSequences = async (orderedItems) => {
    if (!Array.isArray(orderedItems) || orderedItems.length === 0) return false;
    const stateById = new Map(products.map((p) => [String(p.id), p]));
    const changes = orderedItems
      .map((item, idx) => ({ id: item.id, idx, product: stateById.get(String(item.id)) }))
      .filter(({ product, idx }) => product && Number(product.sort_order) !== idx);
    try {
      setIsSaving(true);
      await Promise.all(changes.map(({ id, idx }) => updateProduct({ id, sort_order: idx })));
      if (changes.length === 0) {
        toaster.success("Sequence Updated", "Card order is already up to date.");
        return true;
      }
      toaster.success("Sequence Updated", "All product card sequences have been updated successfully.");
      await loadData();
      return true;
    } catch {
      toaster.error("Failed to update product sequence.");
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteProduct = async (id) => {
    const ok = await confirmDialog({
      title: "Delete Product",
      message:
        PRODUCTS_MESSAGES.DELETE_CONFIRM ||
        "Are you sure you want to delete this product?",
      confirmText: "Delete Product",
      confirmVariant: "delete",
    });
    if (!ok) return;

    try {
      setIsSaving(true);
      await deleteProduct(id);
      toaster.success(
        PRODUCTS_MESSAGES.PRODUCT_DELETED_TITLE,
        PRODUCTS_MESSAGES.PRODUCT_DELETED_DESC,
      );
      await loadData();
    } catch {
      toaster.error(PRODUCTS_MESSAGES.PRODUCT_DELETE_ERROR);
    } finally {
      setIsSaving(false);
    }
  };

  return {
    rawProductsPage,
    banner,
    trustStrip,
    productsSection,
    inquiry,
    catalog,
    products,
    isLoading,
    isSaving,
    openAccordion,
    activeModal,
    activeProductTab,
    currentProduct,
    isEditing,
    activeSections,
    setOpenAccordion,
    toggleAccordion,
    setActiveModal,
    setActiveProductTab,
    isSectionActive,
    toggleSectionStatus,
    updateBanner,
    updateTrustStrip,
    updateSectionHeader,
    updateInquiry,
    updateCatalog,
    updateSeo,
    handleOpenAddProduct,
    handleOpenEditProduct,
    handleCloseEditor,
    handleSaveProduct,
    handleUpdateProductSequences,
    handleDeleteProduct,
    loadData,
  };
};

export const [PageProvider, usePageProvider] = generateContext(useProvider);
