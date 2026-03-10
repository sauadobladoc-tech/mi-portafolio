import indexPageData from "./pages/indexpage.js";

const getData = (page) => {
  switch (page) {
    case "/":
    case "/index.html":
      return indexPageData;
    default:
      return {};
  }
};

export default getData;