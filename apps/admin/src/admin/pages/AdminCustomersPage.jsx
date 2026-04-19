import React, { useState, useEffect, useMemo } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from "framer-motion";

import { ArrowLeft, User } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAdmin } from '@/hooks/useAdmin';
import AdminLayout from "@/components/AdminLayout";

const AdminCustomersPage = () => {
  const { getAllCustomers } = useAdmin();

  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchCustomers();
  }, []); // 🔥 biar refetch kalau hook berubah

  const fetchCustomers = async () => {
  setLoading(true);

  try {
    const results = await getAllCustomers();

    const safeData =
      Array.isArray(results)
        ? results
        : results?.items
        ? results.items
        : [];

    setCustomers(safeData);
  } catch (error) {
    if (!error?.isAbort) {
      console.error('Error fetching customers:', error);
    }
  } finally {
    setLoading(false);
  }
};

  const filteredCustomers = useMemo(() => {
    return customers.filter((c) => {
      const name = c.name || "";
      const email = c.email || "";

      return (
        name.toLowerCase().includes(search.toLowerCase()) ||
        email.toLowerCase().includes(search.toLowerCase())
      );
    });
  }, [customers, search]);

  return (
    <AdminLayout>
      <Helmet>
        <title>Customers - Admin panel</title>
        <meta name="description" content="View customer information and activity." />
      </Helmet>

      <div className="p-4 md:p-6">

        <Link
          to="/admin"
          className="inline-flex items-center text-sm text-gray-500 hover:text-black mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >

          <h1 className="text-2xl md:text-3xl font-bold mb-6">
            Customers
          </h1>

          {/* SEARCH */}
          <div className="mb-6">
            <input
              type="text"
              placeholder="Search name / email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border px-3 py-2 rounded w-full text-sm md:text-base"
            />
          </div>

          {/* LOADING */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-32 md:h-40 bg-gray-200 rounded-lg animate-pulse"></div>
              ))}
            </div>
          ) : filteredCustomers.length > 0 ? (

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">

              {filteredCustomers.map((customer) => (
                <Card key={customer.id}>
                  <CardContent className="p-4 md:p-6">

                    <div className="flex items-start gap-3 md:gap-4">

                      <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                        <User className="w-5 h-5 md:w-6 md:h-6 text-blue-500" />
                      </div>

                      <div className="flex-1 min-w-0">

                        <h3 className="font-semibold text-sm md:text-lg mb-1 truncate">
                          {customer.name || 'No name'}
                        </h3>

                        <p className="text-xs md:text-sm text-gray-500 mb-2 truncate">
                          {customer.email || "-"}
                        </p>

                        <div className="flex flex-wrap items-center gap-2">

                          <Badge variant="outline" className="text-xs">
                            {customer.role || 'user'}
                          </Badge>

                          <span className="text-xs text-gray-400">
                            Joined {new Date(customer.created).toLocaleDateString()}
                          </span>

                        </div>

                      </div>

                    </div>

                  </CardContent>
                </Card>
              ))}

            </div>

          ) : (
            <Card className="text-center py-10">
              <CardContent>
                <p className="text-sm text-gray-500">
                  No customers found
                </p>
              </CardContent>
            </Card>
          )}

        </motion.div>

      </div>
    </AdminLayout>
  );
};

export default AdminCustomersPage;