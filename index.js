//imports
//--------------------------------------------------------------------------------------------------------------------------
const fs = require("fs");
const http = require("http");
const url = require("url");

//replace templates
//--------------------------------------------------------------------------------------------------------------------------
const replaceTemplate = (temp, product) => {
  let output = temp.replace(/{%PRODUCTNAME%}/g, product.productName);
  output = output.replace(/{%IMAGE%}/g, product.image);
  output = output.replace(/{%PRICE%}/g, product.price);
  output = output.replace(/{%FROM%}/g, product.from);
  output = output.replace(/{%NUTRIENTS%}/g, product.nutrients);
  output = output.replace(/{%QUANTITY%}/g, product.quantity);
  output = output.replace(/{%DESCRIPTION%}/g, product.description);
  output = output.replace(/{%ID%}/g, product.id);

  if (!product.organic) {
    output = output.replace(/{%NOT_ORGANIC%}/g, "not-organic");
  }

  return output;
};

//templates
//--------------------------------------------------------------------------------------------------------------------------
const tempOverview = fs.readFileSync(
  `${__dirname}/templates/template-overview.html`,
  "utf-8",
);

const tempCard = fs.readFileSync(
  `${__dirname}/templates/template-card.html`,
  "utf-8",
);

const tempProduct = fs.readFileSync(
  `${__dirname}/templates/template-product.html`,
  "utf-8",
);

//reading the data from data.json file
//--------------------------------------------------------------------------------------------------------------------------

//string data
const data = fs.readFileSync(`${__dirname}/dev-data/data.json`, "utf-8");

// JSON data
const dataObj = JSON.parse(data);

//server
//--------------------------------------------------------------------------------------------------------------------------
const server = http.createServer((req, res) => {
  //const pathName = req.url;
  const { query, pathname: pathname } = url.parse(req.url, true);

  // routing
  //--------------------------------------------------------------------------------------------------------------------------

  // overview page
  if (pathname === "/" || pathname === "/overview") {
    const cardsHTML = dataObj
      .map((el) => replaceTemplate(tempCard, el))
      .join("");

    //debugging
    //console.log(cardsHTML);

    res.writeHead(200, { "Content-Type": "text/html" });

    const output = tempOverview.replace("{%PRODUCT_CARDS%}", cardsHTML);

    res.end(output);

    //product page
  } else if (pathname === "/product") {
    res.writeHead(200, { "Content-Type": "text/html" });
    const product = dataObj[query.id];
    const output = replaceTemplate(tempProduct, product);
    res.end(output);
    //res.end("This is the PRODUCT page!");

    // api page
  } else if (pathname === "/api") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(data);

    //page not found page
  } else {
    res.writeHead(404, {
      "Content-type": "text/html",
      "My-own-header": "hello-javascript",
    });
    res.end("PAGE NOT FOUND!");
  }
});

server.listen(8000, "127.0.0.1", () => {
  console.log("listening to requests on PORT:8000!");
});
