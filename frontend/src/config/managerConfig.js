const configs = {
  electronics: {
    title: "Electronics",
    singular: "Electronic",
    desc: "Manage the product categories available in your store.",
    fields: [["elcName", "Electronic name", "text"], ["brandsCount", "Number of brands", "number"]],
    columns: [["elcId", "ID"], ["elcName", "Electronic"], ["brandsCount", "Brands"]],
    initial: {
      elcName: "",
      brandsCount: 0
    }
  },
  brands: {
    title: "Brands",
    singular: "Brand",
    desc: "Manage the brands associated with each electronic category.",
    fields: [["brandName", "Brand name", "text"], ["quantity", "Quantity", "number"], ["electronicId", "Electronic ID", "number"]],
    columns: [["bId", "ID"], ["brandName", "Brand"], ["quantity", "Quantity"], ["electronicId", "Electronic ID"]],
    initial: {
      brandName: "",
      quantity: 0,
      electronicId: ""
    }
  },
  categories: {
    title: "Categories",
    singular: "Model",
    desc: "Organize product models under their brands and electronics.",
    fields: [["model", "Model name", "text"], ["brandId", "Brand ID", "number"], ["electronicId", "Electronic ID", "number"]],
    columns: [["cId", "ID"], ["model", "Model"], ["brandId", "Brand ID"], ["electronicId", "Electronic ID"]],
    initial: {
      model: "",
      brandId: "",
      electronicId: ""
    }
  }
};
export default configs;
