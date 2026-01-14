"use client";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Edit, Save, Search, Trash } from "lucide-react";
import Image from "next/image";
import productData from "./data/data.json";

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  sales: number;
  image: string;
  [key: string]: string | number;
}

const ProductsTable = () => {
  const [products, setProducts] = useState<Product[]>(
    productData.products as Product[]
  );
  const [searchTerm, setSearchTerm] = useState<string>("");

  const filteredProducts = useMemo(() => {
    return (
      products.filter((product) =>
        product.name
          .toLocaleLowerCase()
          .includes(searchTerm.toLocaleLowerCase())
      ) ||
      products.filter((product) =>
        product.category
          .toLocaleLowerCase()
          .includes(searchTerm.toLocaleLowerCase())
      )
    );
  }, [searchTerm, products]);

  const [editingRow, setEditingRow] = useState<string | null>(null);

  const handleEditClick = (id: string) => {
    setEditingRow(id);
  };
  const handleSaveClick = () => {
    setEditingRow(null);
  };
  const handleChange = (id: string, field: string, value: string) => {
    if (!/^\d*\.?\d*$/.test(value)) return;
    setProducts((prev) =>
      prev.map((product) =>
        product.id === id ? { ...product, [field]: Number(value) } : product
      )
    );
  };

  const handelDelete = (id: string) => {
    const confirmDelete = window.confirm(
      "Are you Sure , you want delete this product"
    );

    if (confirmDelete) {
      setProducts((pre) => pre.filter((product) => product.id !== id));
    }
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, delay: 0.2 }}
      className="bg-[#1e1e1e] border border-[#1f1f1f] rounded-xl  mx-2 md:mx-0 mb-8 "
    >
      <div className=" flex flex-col p-4 md:flex-row justify-between items-center mb-6 gap4 md:gap-0 ">
        <h1 className=" text-lg md:text-xl font-semibold text-gray-100 text-center md:text-left ">
          Products List
        </h1>
        <div className=" relative w-full md:w-auto">
          <input
            type="text"
            placeholder="Search Products..."
            onChange={(e) => setSearchTerm(e.target.value)}
            value={searchTerm}
            className=" bg-[#2f2f2f] txet-white placeholder-gray-400 rounded-lg pl-10 pr-4 py-2 w-full  md:w-64 focus:ring-2 focus:ring-gray-500 transition duration-200 text-sm"
          />
          <Search
            size={18}
            className=" absolute left-3 top-2.5 text-gray-400 "
          />
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-700 ">
          <thead>
            <tr>
              {[
                "Name",
                "Product Id",
                "Category",
                "Price",
                "Stock",
                "Sales",
                "Actions",
              ].map((header, i) => (
                <th
                  key={i}
                  className="px-3 md:py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider hidden md:table-cell"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700 ">
            {filteredProducts.map((product: Product) => (
              <motion.tr
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
                className={`flex flex-col md:table-row mb-4 md:mb-0 border-b md:border-b-0 border-gray-700 md:border-none p-2 md:p-0
                  ${
                    editingRow === product.id
                      ? "bg-[#2f2f2f] ring-gray-500 "
                      : ""
                  }
                  `}
              >
                <td className="md:hidden px-3 py-2 ">
                  <div className="flex items-center justify-between  ">
                    <div className="flex items-center ">
                      <Image
                        src={product.image}
                        alt={product.name}
                        width={36}
                        height={36}
                        className="w-9 h-9 rounded-full"
                      />
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-100">
                          {product.name}
                        </div>
                        <div className="text-xs text-gray-400 ">
                          ID: {product.id}
                        </div>
                      </div>
                    </div>
                    <div className=" flex space-x-1 -mt-1 mr-1 ">
                      <button
                        className=" text-indigo-500 hover:text-indigo-300 "
                        onClick={() =>
                          editingRow === product.id
                            ? handleSaveClick()
                            : handleEditClick(product.id)
                        }
                      >
                        {editingRow === product.id ? (
                          <Save size={16} />
                        ) : (
                          <Edit size={16} />
                        )}
                      </button>{" "}
                      <button
                        onClick={() => handelDelete(product.id)}
                        className=" text-red-500 hover:text-red-300 "
                      >
                        <Trash size={16} />
                      </button>
                    </div>
                  </div>
                  <div className="mt-2 text-xs text-gray-300">
                    <div>Category: {product.category}</div>
                    {["price", "stock", "sales"].map((field, i) => (
                      <div key={i}>
                        <span className=" capitalize ">{field} :</span>{" "}
                        {editingRow === product.id ? (
                          <input
                            type="text"
                            className="bg-transparent text-white border border-gray-400 w-16 text-center text-xs ml-1 "
                            value={product[field]}
                            onChange={(e) =>
                              handleChange(product.id, field, e.target.value)
                            }
                          />
                        ) : field === "price" ? (
                          `$${product[field].toFixed(2)}`
                        ) : (
                          product[field]
                        )}
                      </div>
                    ))}
                  </div>
                </td>
                <td className="hidden md:table-cell px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-100 ">
                  <div className="flex items-center">
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={40}
                      height={40}
                      className="w-10 h-10 rounded-full"
                    />
                    <div className="ml-4">{product.name}</div>
                  </div>
                </td>
                <td className="hidden md:table-cell px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-100 ">
                  {product.id}
                </td>
                <td className="hidden md:table-cell px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-100 ">
                  {product.category}
                </td>
                {["price", "stock", "sales"].map((field, i) => (
                  <td
                    key={i}
                    className={`hidden md:table-cell px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-300 ${
                      editingRow === product.id ? "border border-gray-400" : ""
                    }`}
                  >
                    {editingRow === product.id ? (
                      <input
                        type="text"
                        onChange={(e) => {
                          handleChange(product.id, field, e.target.value);
                        }}
                        value={product[field]}
                        className="bg-transparent border-none text-white outline-none w-16 text-center"
                      />
                    ) : field === "price" ? (
                      `${product[field].toFixed(2)}`
                    ) : (
                      product[field]
                    )}
                  </td>
                ))}
                <td className="hidden md:table-cell px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-300 ">
                  <button
                    className=" text-indigo-500 hover:text-indigo-300  cursor-pointer "
                    onClick={() =>
                      editingRow === product.id
                        ? handleSaveClick()
                        : handleEditClick(product.id)
                    }
                  >
                    {editingRow === product.id ? (
                      <Save size={18} />
                    ) : (
                      <Edit size={16} />
                    )}
                  </button>{" "}
                  <button
                    onClick={() => handelDelete(product.id)}
                    className=" text-red-500 hover:text-red-300  cursor-pointer"
                  >
                    <Trash size={16} />
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default ProductsTable;
